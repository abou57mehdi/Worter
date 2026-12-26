import { parseGender, stripArticle } from './german';
import type { ItemKind, TranslationResult } from '@/types/vocab';

const GEMINI_MODEL = 'gemini-3.5-flash-lite';
const OPENROUTER_MODEL = 'nvidia/nemotron-3.5-lightning:free';
/** Gemini normally answers in about a second; past this the backup takes over. */
const GEMINI_TIMEOUT_MS = 8_000;

/** A failure whose message and HTTP status are safe to show to the user. */
export class TranslationError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

function buildPrompt(text: string): string {
  return [
    'You are a German-to-English translator helping a beginner watching German TV series.',
    'Translate the German input into natural English (handling informal dialogue, slang, and regional German).',
    'Return ONLY a JSON object with these fields:',
    '- kind: "word" for a single word (a noun with its article also counts as a word), "phrase" for a multi-word expression/idiom, or "sentence" for a full clause/sentence.',
    '- translation: natural English translation.',
    '- lemma: dictionary base form in German: infinitive for verbs (including separable prefixes), nominative singular WITHOUT article for nouns; empty string for full sentences.',
    '- pos: concise part of speech (e.g., "noun", "verb", "adjective", "pronoun", "verb phrase", "idiom", or empty string for sentences).',
    '- gender: only for a single noun: "m" (der), "f" (die) or "n" (das) of the singular; otherwise empty string.',
    '- plural: only for a single noun: nominative plural WITHOUT article; empty string if it has none.',
    '- note: optional very short usage/grammar/slang note in English (max ~12 words, or empty string). Do not repeat the gender or plural.',
    'Capitals matter: "Essen" is the noun (food), "essen" is the verb (to eat). If a lowercase word only exists as a noun, treat it as that noun.',
    '',
    `German input: ${JSON.stringify(text)}`,
  ].join('\n');
}

function normalizeKind(value: unknown, text: string): ItemKind {
  if (value === 'word' || value === 'phrase' || value === 'sentence') return value;
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount === 1) return 'word';
  if (wordCount <= 4 && !/[.!?]/.test(text)) return 'phrase';
  return 'sentence';
}

function parseResult(rawOutput: string, text: string): TranslationResult {
  if (!rawOutput) {
    throw new TranslationError('Translation service returned an empty response.', 502);
  }
  let parsed: Partial<Record<keyof TranslationResult, unknown>> | null;
  try {
    parsed = JSON.parse(rawOutput);
  } catch {
    throw new TranslationError('Translation came back unreadable. Try again.', 502);
  }
  const field = (value: unknown) => (typeof value === 'string' ? value.trim() : '');
  const result: TranslationResult = {
    kind: normalizeKind(parsed?.kind, text),
    translation: field(parsed?.translation),
    lemma: field(parsed?.lemma),
    pos: field(parsed?.pos),
    gender: parseGender(parsed?.gender),
    plural: stripArticle(field(parsed?.plural)),
    note: field(parsed?.note),
  };
  if (result.kind !== 'word') {
    result.gender = '';
    result.plural = '';
  }
  if (!result.translation) {
    throw new TranslationError('Translation was empty. Try regenerating.', 502);
  }
  return result;
}

async function assertOk(res: Response): Promise<void> {
  if (res.ok) return;
  if (res.status === 429) {
    throw new TranslationError('Rate limit reached. Please wait a moment.', 429);
  }
  const errText = await res.text().catch(() => '');
  throw new TranslationError(
    `Translation service error (${res.status}). ${errText.slice(0, 120)}`.trim(),
    502,
  );
}

async function translateWithGemini(text: string, apiKey: string): Promise<TranslationResult> {
  const model = process.env.GEMINI_MODEL || GEMINI_MODEL;
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ parts: [{ text: buildPrompt(text) }] }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
      signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
    },
  );
  await assertOk(res);
  const json = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const parts = json.candidates?.[0]?.content?.parts ?? [];
  return parseResult(parts.map((part) => part.text ?? '').join(''), text);
}

async function translateWithOpenRouter(text: string, apiKey: string): Promise<TranslationResult> {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: process.env.OPENROUTER_MODEL || OPENROUTER_MODEL,
      messages: [{ role: 'user', content: buildPrompt(text) }],
      response_format: { type: 'json_object' },
      temperature: 0.2,
    }),
  });
  await assertOk(res);
  const json = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return parseResult(json.choices?.[0]?.message?.content ?? '', text);
}

/** Gemini first; OpenRouter when Gemini is missing, slow, failing or over its limit. */
export async function translateText(text: string): Promise<TranslationResult> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openRouterKey = process.env.OPENROUTER_API_KEY;

  if (geminiKey) {
    try {
      return await translateWithGemini(text, geminiKey);
    } catch (err) {
      console.error('Gemini translation failed:', err instanceof Error ? err.message : err);
      if (!openRouterKey) {
        throw err instanceof TranslationError
          ? err
          : new TranslationError('Translation service did not respond. Try again.', 502);
      }
    }
  }
  if (!openRouterKey) {
    throw new TranslationError('No translation API key is configured on the server.', 500);
  }
  return translateWithOpenRouter(text, openRouterKey);
}
