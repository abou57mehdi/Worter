import type { Gender, ItemKind, VocabItem } from '@/types/vocab';

export const ARTICLES: Record<Exclude<Gender, ''>, string> = {
  m: 'der',
  f: 'die',
  n: 'das',
};

type NounFields = Pick<VocabItem, 'text' | 'lemma' | 'gender' | 'plural'>;

function collapse(text: string): string {
  return text.normalize('NFC').trim().replace(/\s+/g, ' ');
}

/** "der Tisch" -> "Tisch". A lone "der" is left alone. */
export function stripArticle(text: string): string {
  return collapse(text).replace(/^(der|die|das)\s+(?=\S)/i, '');
}

export function parseGender(value: unknown): Gender {
  const v = typeof value === 'string' ? value.trim().toLowerCase() : '';
  if (v === 'm' || v === 'der' || v === 'masculine') return 'm';
  if (v === 'f' || v === 'die' || v === 'feminine') return 'f';
  if (v === 'n' || v === 'das' || v === 'neuter') return 'n';
  return '';
}

/**
 * How a captured text is stored: nouns lose their article and gain a capital,
 * other single words lose a capital typed by a phone keyboard. "Sie" keeps its
 * own spelling because the capital changes the meaning.
 */
export function canonicalText(
  text: string,
  info: { kind: ItemKind; gender: Gender; pos: string },
): string {
  const clean = collapse(text);
  if (info.kind !== 'word') return clean;
  if (info.gender || /\bnoun\b/i.test(info.pos)) {
    const noun = stripArticle(clean);
    return noun.charAt(0).toUpperCase() + noun.slice(1);
  }
  if (!info.pos || /pronoun|name/i.test(info.pos)) return clean;
  return clean.charAt(0).toLowerCase() + clean.slice(1);
}

/**
 * Identity of an item in the library. The first letter of a single word keeps
 * its case, so "essen" (to eat) and "Essen" (food) are two different entries.
 */
export function dedupeKey(text: string): string {
  const clean = collapse(text);
  if (/\s/.test(clean)) return clean.toLowerCase();
  return clean.charAt(0) + clean.slice(1).toLowerCase();
}

/** Dictionary form of a noun, or null when the item is not a gendered noun. */
export function nounInfo(item: NounFields): {
  article: string;
  gender: Exclude<Gender, ''>;
  lemma: string;
  plural: string;
  /** False when the saved text is itself a plural or another inflected form. */
  isBaseForm: boolean;
} | null {
  if (!item.gender) return null;
  const lemma = stripArticle(item.lemma || item.text);
  return {
    article: ARTICLES[item.gender],
    gender: item.gender,
    lemma,
    plural: stripArticle(item.plural),
    isBaseForm: lemma === item.text,
  };
}

/** "das Haus" for a noun in its base form, otherwise the text as saved. */
export function withArticle(item: NounFields): string {
  const noun = nounInfo(item);
  return noun?.isBaseForm ? `${noun.article} ${item.text}` : item.text;
}
