import { AiError, askAi } from './ai';
import { dedupeKey, parseGender, stripArticle } from './german';
import type { CoreWord } from './core';

/** Words shown per request; a few extra are asked for to replace repeats. */
export const SUGGESTION_COUNT = 20;
const REQUESTED_COUNT = 30;
export const MAX_EXCLUDED = 150;
const TIMEOUT_MS = 25_000;

/** Stored with each word, so renaming one starts that category afresh. */
export const TOPICS = [
  'football',
  'cooking',
  'restaurant',
  'shopping',
  'travel',
  'health',
  'fitness',
  'work',
  'school',
  'music',
  'films & TV',
  'internet',
  'animals',
  'nature',
  'feelings',
] as const;

export type Topic = (typeof TOPICS)[number];

export function isTopic(value: unknown): value is Topic {
  return TOPICS.includes(value as Topic);
}

function buildPrompt(topic: string, exclude: string[]): string {
  return [
    'You choose German vocabulary for a complete beginner (level A1 to A2).',
    `List the ${REQUESTED_COUNT} most useful everyday German words about the topic, most useful first. Mix nouns, verbs and adjectives.`,
    'Return ONLY a JSON object: {"words": [...]}. Each word has these fields:',
    '- word: dictionary form. Nouns in the singular WITHOUT article, verbs in the infinitive.',
    '- gender: only for nouns: "m" (der), "f" (die) or "n" (das); otherwise empty string.',
    '- plural: only for nouns: plural WITHOUT article; empty string if it has none.',
    '- pos: "noun", "verb", "adjective" or another short part of speech.',
    '- english: short meaning of the word in ENGLISH, never in German. Verbs start with "to".',
    '- example: one very simple, correct German sentence in the present tense, at most 8 words, that contains the word.',
    '- exampleEnglish: the example translated into natural ENGLISH.',
    'No proper names, no rare or technical words, no repeats.',
    `Topic: ${JSON.stringify(topic)}`,
    `Do not use any of these words: ${JSON.stringify(exclude)}`,
  ].join('\n');
}

/** Keeps the complete, sensibly short entries. */
export function parseSuggestions(json: unknown, topic: string): CoreWord[] {
  const list = (json as { words?: unknown } | null)?.words;
  const seen = new Set<string>();
  const words: CoreWord[] = [];
  for (const entry of Array.isArray(list) ? list : []) {
    const field = (name: string) => {
      const value = (entry as Record<string, unknown> | null)?.[name];
      return typeof value === 'string' ? value.normalize('NFC').trim() : '';
    };
    const gender = parseGender(field('gender'));
    const base = stripArticle(field('word'));
    const text = gender ? base.charAt(0).toUpperCase() + base.slice(1) : base;
    const word: CoreWord = {
      key: dedupeKey(text),
      text,
      gender,
      plural: gender ? stripArticle(field('plural')) : '',
      type: text.includes(' ') ? 'phrase' : 'word',
      pos: field('pos'),
      translation: field('english'),
      example: field('example'),
      exampleMeaning: field('exampleEnglish'),
      topic,
      custom: true,
    };
    const complete = word.text && word.translation && word.example && word.exampleMeaning;
    const short =
      word.text.length <= 40 &&
      word.plural.length <= 40 &&
      word.pos.length <= 30 &&
      word.translation.length <= 60 &&
      word.example.length <= 100 &&
      word.exampleMeaning.length <= 120;
    if (!complete || !short || seen.has(word.key)) continue;
    seen.add(word.key);
    words.push(word);
  }
  if (words.length === 0) throw new AiError('No usable words came back. Try again.', 502);
  return words;
}

export function suggestTopicWords(topic: string, exclude: string[]): Promise<CoreWord[]> {
  return askAi(buildPrompt(topic, exclude), (json) => parseSuggestions(json, topic), TIMEOUT_MS);
}

/** The model is told what to avoid but may not listen, so repeats go here. */
export function freshSuggestions(words: CoreWord[], takenKeys: Set<string>): CoreWord[] {
  return words.filter((word) => !takenKeys.has(word.key)).slice(0, SUGGESTION_COUNT);
}
