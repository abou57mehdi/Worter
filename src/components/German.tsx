import { nounInfo } from '@/lib/german';
import type { VocabItem } from '@/types/vocab';

type Noun = Pick<VocabItem, 'text' | 'lemma' | 'gender' | 'plural'>;

/** The saved text, with its article in the gender colour when it is a noun. */
export function GermanWord({ item }: { item: Noun }) {
  const noun = nounInfo(item);
  return (
    <span lang="de">
      {noun?.isBaseForm && <span className={`gender-${noun.gender}`}>{noun.article} </span>}
      {item.text}
    </span>
  );
}

/** Dictionary form and plural: "das Haus, die Häuser". Nothing for other words. */
export function NounForms({ item }: { item: Noun }) {
  const noun = nounInfo(item);
  if (!noun) return null;
  return (
    <span lang="de">
      <span className={`font-extrabold gender-${noun.gender}`}>{noun.article}</span> {noun.lemma}
      {noun.plural && `, die ${noun.plural}`}
    </span>
  );
}
