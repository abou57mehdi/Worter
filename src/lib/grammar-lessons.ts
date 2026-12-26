/**
 * Hand-written lessons. Markup in German examples: **x** is the part being
 * taught, and {m|der} {f|die} {n|das} show a word in its gender colour.
 * Every prompt contains exactly one ____ blank.
 */

export interface GrammarExample {
  de: string;
  en: string;
}

export interface GrammarCard {
  title: string;
  body: string;
  examples: GrammarExample[];
}

export interface GrammarExercise {
  id: string;
  prompt: string;
  en: string;
  answer: string;
  /** Present for tap exercises; absent when the answer is typed. */
  options?: string[];
  why: string;
}

export interface GrammarLesson {
  id: string;
  title: string;
  subtitle: string;
  cards: GrammarCard[];
  exercises: GrammarExercise[];
  /** Forms that reliably show this rule, used to find the learner's own sentences. */
  libraryWords: string[];
}

export const UPCOMING_LESSONS = [
  'Regular verbs',
  'Word order',
  'Nicht, kein and questions',
  'Den and einen (the accusative)',
  'Können, müssen, möchte',
  'Talking about the past',
];

const DER_DIE_DAS = ['der', 'die', 'das'];

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: 'sein',
    title: 'Ich, du, er and sein',
    subtitle: 'I, you, he and “to be”',
    libraryWords: ['bin', 'bist', 'ist', 'sind', 'seid'],
    cards: [
      {
        title: 'One person or thing',
        body: 'These little words say who a sentence is about. Use du with friends and family.',
        examples: [
          { de: '**ich**', en: 'I' },
          { de: '**du**', en: 'you (a friend)' },
          { de: '**er**', en: 'he' },
          { de: '**sie**', en: 'she' },
          { de: '**es**', en: 'it' },
        ],
      },
      {
        title: 'The forms of sein',
        body: 'Sein means “to be”. It is irregular, so learn it by heart. Wir means “we”, and ihr means “you all”.',
        examples: [
          { de: 'ich **bin**', en: 'I am' },
          { de: 'du **bist**', en: 'you are' },
          { de: 'er, sie, es **ist**', en: 'he, she, it is' },
          { de: 'wir, sie **sind**', en: 'we are, they are' },
          { de: 'ihr **seid**', en: 'you all are' },
        ],
      },
      {
        title: 'Sie has three meanings',
        body: 'It can be “she”, “they” or a polite “you”. The verb tells you which. Polite Sie always has a capital.',
        examples: [
          { de: 'Ist **sie** müde?', en: 'Is she tired?' },
          { de: 'Sind **sie** müde?', en: 'Are they tired?' },
          { de: 'Sind **Sie** müde?', en: 'Are you tired? (polite)' },
        ],
      },
      {
        title: 'Your first sentences',
        body: 'The order is the same as in English. For jobs, German leaves out “a”.',
        examples: [
          { de: 'Ich **bin** Anna.', en: 'I am Anna.' },
          { de: 'Er **ist** Lehrer.', en: 'He is a teacher.' },
          { de: 'Das Haus **ist** groß.', en: 'The house is big.' },
        ],
      },
    ],
    exercises: [
      { id: 'ich-bin', prompt: 'Ich ____ Anna.', en: 'I am Anna.', answer: 'bin', options: ['bin', 'bist', 'ist'], why: 'Ich goes with bin.' },
      { id: 'du-bist', prompt: 'Du ____ mein Freund.', en: 'You are my friend.', answer: 'bist', options: ['bin', 'bist', 'seid'], why: 'Du goes with bist.' },
      { id: 'er-ist', prompt: 'Er ____ müde.', en: 'He is tired.', answer: 'ist', options: ['bist', 'ist', 'sind'], why: 'Er goes with ist.' },
      { id: 'wir-sind', prompt: 'Wir ____ hier.', en: 'We are here.', answer: 'sind', options: ['sind', 'seid', 'ist'], why: 'Wir goes with sind.' },
      { id: 'ihr-seid', prompt: 'Ihr ____ nett.', en: 'You all are nice.', answer: 'seid', options: ['sind', 'seid', 'bist'], why: 'Ihr means “you all” and goes with seid.' },
      { id: 'haus-ist', prompt: 'Das Haus ____ groß.', en: 'The house is big.', answer: 'ist', options: ['bist', 'ist', 'sind'], why: 'The house is one thing, “it”, so ist.' },
      { id: 'sie-schwester', prompt: '____ ist meine Schwester.', en: 'She is my sister.', answer: 'Sie', options: ['Er', 'Sie', 'Es'], why: 'Sie with ist means she.' },
      { id: 'er-bruder', prompt: '____ ist mein Bruder.', en: 'He is my brother.', answer: 'Er', options: ['Er', 'Sie', 'Wir'], why: 'Er means he.' },
      { id: 'polite', prompt: 'Sind ____ Frau Weber?', en: 'Are you Ms Weber? (polite)', answer: 'Sie', options: ['du', 'sie', 'Sie'], why: 'Polite “you” is Sie, always with a capital.' },
      { id: 'anna-paul', prompt: 'Anna und Paul ____ müde.', en: 'Anna and Paul are tired.', answer: 'sind', options: ['ist', 'sind', 'seid'], why: 'Anna and Paul means “they”, so sind.' },
      { id: 'type-bin', prompt: 'Ich ____ aus Berlin.', en: 'I am from Berlin.', answer: 'bin', why: 'Ich goes with bin.' },
      { id: 'type-bist', prompt: '____ du müde?', en: 'Are you tired? (to a friend)', answer: 'bist', why: 'Du goes with bist, also in a question.' },
      { id: 'type-ist', prompt: 'Das ____ Paul.', en: 'This is Paul.', answer: 'ist', why: 'One person, so ist.' },
      { id: 'type-sind', prompt: 'Wir ____ aus Hamburg.', en: 'We are from Hamburg.', answer: 'sind', why: 'Wir goes with sind.' },
      { id: 'type-ich', prompt: '____ bin Lehrer.', en: 'I am a teacher.', answer: 'ich', why: 'Bin only goes with ich.' },
      { id: 'type-wir', prompt: '____ sind Freunde.', en: 'We are friends.', answer: 'wir', why: 'Wir means we.' },
    ],
  },
  {
    id: 'der-die-das',
    title: 'Der, die, das',
    subtitle: 'Three words for “the”',
    libraryWords: [],
    cards: [
      {
        title: 'Every noun has a gender',
        body: 'It is masculine, feminine or neuter, and “the” changes to match. In this app, each one has its own colour.',
        examples: [
          { de: '{m|der} Tisch', en: 'the table (masculine)' },
          { de: '{f|die} Lampe', en: 'the lamp (feminine)' },
          { de: '{n|das} Buch', en: 'the book (neuter)' },
        ],
      },
      {
        title: 'Don’t look for logic',
        body: 'For people, the gender is usually what you expect. For things you have to learn it, so always learn a noun with its article.',
        examples: [
          { de: '{m|der} Mann', en: 'the man' },
          { de: '{f|die} Frau', en: 'the woman' },
          { de: '{n|das} Kind', en: 'the child' },
          { de: '{n|das} Mädchen', en: 'the girl (a surprise!)' },
        ],
      },
      {
        title: 'Some endings help',
        body: 'Words in -ung, -heit and -keit are always die. Words in -chen are always das. Most words in -e are die.',
        examples: [
          { de: '{f|die} Wohn**ung**', en: 'the flat' },
          { de: '{f|die} Frei**heit**', en: 'the freedom' },
          { de: '{n|das} Mäd**chen**', en: 'the girl' },
          { de: '{f|die} Blum**e**', en: 'the flower' },
        ],
      },
      {
        title: 'Nouns get a capital',
        body: 'Every noun starts with a capital letter, even in the middle of a sentence.',
        examples: [
          { de: 'Das **B**uch ist gut.', en: 'The book is good.' },
          { de: 'Die **L**ampe ist neu.', en: 'The lamp is new.' },
        ],
      },
    ],
    exercises: [
      { id: 'mann', prompt: '____ Mann', en: 'the man', answer: 'der', options: DER_DIE_DAS, why: 'Mann is masculine, so der.' },
      { id: 'frau', prompt: '____ Frau', en: 'the woman', answer: 'die', options: DER_DIE_DAS, why: 'Frau is feminine, so die.' },
      { id: 'kind', prompt: '____ Kind', en: 'the child', answer: 'das', options: DER_DIE_DAS, why: 'Kind is neuter, so das.' },
      { id: 'tisch', prompt: '____ Tisch', en: 'the table', answer: 'der', options: DER_DIE_DAS, why: 'Tisch is masculine: der Tisch.' },
      { id: 'lampe', prompt: '____ Lampe', en: 'the lamp', answer: 'die', options: DER_DIE_DAS, why: 'Most nouns ending in -e are die.' },
      { id: 'buch', prompt: '____ Buch', en: 'the book', answer: 'das', options: DER_DIE_DAS, why: 'Buch is neuter: das Buch.' },
      { id: 'wohnung', prompt: '____ Wohnung', en: 'the flat', answer: 'die', options: DER_DIE_DAS, why: 'Words ending in -ung are always die.' },
      { id: 'maedchen', prompt: '____ Mädchen', en: 'the girl', answer: 'das', options: DER_DIE_DAS, why: 'Words ending in -chen are always das, even for a girl.' },
      { id: 'freiheit', prompt: '____ Freiheit', en: 'the freedom', answer: 'die', options: DER_DIE_DAS, why: 'Words ending in -heit are always die.' },
      { id: 'capital', prompt: 'Das ____ ist neu.', en: 'The house is new.', answer: 'Haus', options: ['haus', 'Haus'], why: 'Every noun starts with a capital letter.' },
      { id: 'type-vater', prompt: '____ Vater', en: 'the father', answer: 'der', why: 'A father is masculine, so der.' },
      { id: 'type-mutter', prompt: '____ Mutter', en: 'the mother', answer: 'die', why: 'A mother is feminine, so die.' },
      { id: 'type-broetchen', prompt: '____ Brötchen', en: 'the bread roll', answer: 'das', why: 'Words ending in -chen are always das.' },
      { id: 'type-zeitung', prompt: '____ Zeitung', en: 'the newspaper', answer: 'die', why: 'Words ending in -ung are always die.' },
      { id: 'type-krankheit', prompt: '____ Krankheit', en: 'the illness', answer: 'die', why: 'Words ending in -heit are always die.' },
    ],
  },
  {
    id: 'ein-plural',
    title: 'Ein, eine and plurals',
    subtitle: 'Saying “a” and “more than one”',
    libraryWords: ['eine'],
    cards: [
      {
        title: 'A and an',
        body: 'Der and das words take ein. Die words take eine.',
        examples: [
          { de: '{m|ein} Tisch', en: 'a table (der)' },
          { de: '{n|ein} Buch', en: 'a book (das)' },
          { de: '{f|eine} Lampe', en: 'a lamp (die)' },
        ],
      },
      {
        title: 'In the plural it is always die',
        body: 'Good news: with more than one, “the” is die for every noun, whatever its gender.',
        examples: [
          { de: '{m|der} Tisch → **die** Tische', en: 'the table → the tables' },
          { de: '{f|die} Lampe → **die** Lampen', en: 'the lamp → the lamps' },
          { de: '{n|das} Kind → **die** Kinder', en: 'the child → the children' },
        ],
      },
      {
        title: 'Plural endings',
        body: 'There are several patterns, so learn each noun with its plural. One useful rule: nouns in -e almost always add -n.',
        examples: [
          { de: 'die Lampe**n**', en: 'the lamps' },
          { de: 'die Tisch**e**', en: 'the tables' },
          { de: 'die Kind**er**', en: 'the children' },
          { de: 'die Auto**s**', en: 'the cars' },
          { de: 'die B**ü**ch**er**', en: 'the books' },
        ],
      },
      {
        title: 'No “a” in the plural',
        body: 'Ein has no plural. Just use the noun alone, or a number.',
        examples: [
          { de: 'Das ist **ein** Buch.', en: 'This is a book.' },
          { de: 'Das sind **Bücher**.', en: 'These are books.' },
          { de: '**zwei** Bücher', en: 'two books' },
        ],
      },
    ],
    exercises: [
      { id: 'ein-tisch', prompt: '____ Tisch', en: 'a table (der Tisch)', answer: 'ein', options: ['ein', 'eine'], why: 'Der words take ein.' },
      { id: 'eine-lampe', prompt: '____ Lampe', en: 'a lamp (die Lampe)', answer: 'eine', options: ['ein', 'eine'], why: 'Die words take eine.' },
      { id: 'ein-buch', prompt: '____ Buch', en: 'a book (das Buch)', answer: 'ein', options: ['ein', 'eine'], why: 'Das words take ein.' },
      { id: 'eine-wohnung', prompt: 'Das ist ____ Wohnung.', en: 'This is a flat.', answer: 'eine', options: ['ein', 'eine'], why: 'Words ending in -ung are die, so eine.' },
      { id: 'ein-maedchen', prompt: 'Das ist ____ Mädchen.', en: 'This is a girl.', answer: 'ein', options: ['ein', 'eine'], why: 'Words ending in -chen are das, so ein.' },
      { id: 'die-tische', prompt: '____ Tische', en: 'the tables', answer: 'die', options: DER_DIE_DAS, why: 'In the plural, “the” is always die.' },
      { id: 'die-kinder', prompt: '____ Kinder', en: 'the children', answer: 'die', options: DER_DIE_DAS, why: 'One child is das Kind, but the plural is always die.' },
      { id: 'zwei-lampen', prompt: 'zwei ____', en: 'two lamps', answer: 'Lampen', options: ['Lampe', 'Lampen', 'Lampes'], why: 'Nouns ending in -e add -n.' },
      { id: 'drei-autos', prompt: 'drei ____', en: 'three cars', answer: 'Autos', options: ['Auto', 'Autos', 'Auten'], why: 'Auto adds -s: die Autos.' },
      { id: 'das-sind', prompt: 'Das sind ____.', en: 'These are books.', answer: 'Bücher', options: ['Buch', 'Bücher', 'eine Bücher'], why: 'The plural of Buch is Bücher, with no word for “a”.' },
      { id: 'type-blumen', prompt: 'vier ____', en: 'four flowers (one: Blume)', answer: 'Blumen', why: 'Nouns ending in -e add -n.' },
      { id: 'type-kinder', prompt: 'zwei ____', en: 'two children (one: Kind)', answer: 'Kinder', why: 'Kind adds -er: die Kinder.' },
      { id: 'type-die', prompt: '____ Bücher', en: 'the books', answer: 'die', why: 'In the plural, “the” is always die.' },
      { id: 'type-eine', prompt: '____ Zeitung', en: 'a newspaper (die Zeitung)', answer: 'eine', why: 'Die words take eine.' },
      { id: 'type-ein', prompt: '____ Mann', en: 'a man (der Mann)', answer: 'ein', why: 'Der words take ein.' },
    ],
  },
  {
    id: 'haben',
    title: 'Haben: to have',
    subtitle: 'What you have, and being hungry',
    libraryWords: [],
    cards: [
      {
        title: 'The forms of haben',
        body: 'Most forms are regular. Watch out for du hast and er hat, which lose the b.',
        examples: [
          { de: 'ich **habe**', en: 'I have' },
          { de: 'du **hast**', en: 'you have' },
          { de: 'er, sie, es **hat**', en: 'he, she, it has' },
          { de: 'wir, sie, Sie **haben**', en: 'we, they, you (polite) have' },
          { de: 'ihr **habt**', en: 'you all have' },
        ],
      },
      {
        title: 'Saying what you have',
        body: 'Use it just like “have” in English. With der words, ein changes to einen. That comes in a later lesson.',
        examples: [
          { de: 'Ich **habe** Zeit.', en: 'I have time.' },
          { de: 'Sie **hat** eine Schwester.', en: 'She has a sister.' },
          { de: 'Wir **haben** ein Auto.', en: 'We have a car.' },
        ],
      },
      {
        title: 'Hungry, thirsty, scared',
        body: 'In German you “have” hunger, thirst and fear. But for your age you use sein, as in English.',
        examples: [
          { de: 'Ich **habe** Hunger.', en: 'I am hungry.' },
          { de: 'Er **hat** Durst.', en: 'He is thirsty.' },
          { de: 'Ich **bin** zwanzig Jahre alt.', en: 'I am twenty years old.' },
        ],
      },
      {
        title: 'Asking a question',
        body: 'Put the verb first. German has no word for the English “do” in questions.',
        examples: [
          { de: '**Hast** du Zeit?', en: 'Do you have time?' },
          { de: '**Habt** ihr Hunger?', en: 'Are you all hungry?' },
        ],
      },
    ],
    exercises: [
      { id: 'ich-habe', prompt: 'Ich ____ Zeit.', en: 'I have time.', answer: 'habe', options: ['habe', 'hast', 'hat'], why: 'Ich goes with habe.' },
      { id: 'du-hast', prompt: 'Du ____ ein Auto.', en: 'You have a car.', answer: 'hast', options: ['habst', 'hast', 'hat'], why: 'Du goes with hast. The b disappears.' },
      { id: 'anna-hat', prompt: 'Anna ____ eine Schwester.', en: 'Anna has a sister.', answer: 'hat', options: ['habt', 'hat', 'haben'], why: 'Anna is “she”, so hat.' },
      { id: 'wir-haben', prompt: 'Wir ____ ein Haus.', en: 'We have a house.', answer: 'haben', options: ['haben', 'habt', 'habe'], why: 'Wir goes with haben.' },
      { id: 'ihr-habt', prompt: 'Ihr ____ Kinder.', en: 'You all have children.', answer: 'habt', options: ['haben', 'habt', 'hat'], why: 'Ihr goes with habt.' },
      { id: 'hunger', prompt: 'Ich ____ Hunger.', en: 'I am hungry.', answer: 'habe', options: ['bin', 'habe'], why: 'In German you “have” hunger: ich habe Hunger.' },
      { id: 'alter', prompt: 'Ich ____ zwanzig Jahre alt.', en: 'I am twenty years old.', answer: 'bin', options: ['bin', 'habe'], why: 'Age uses sein, as in English: ich bin.' },
      { id: 'polite', prompt: '____ Sie Zeit?', en: 'Do you have time? (polite)', answer: 'Haben', options: ['Hast', 'Haben', 'Habt'], why: 'Polite Sie goes with haben.' },
      { id: 'paul-anna', prompt: 'Paul und Anna ____ Durst.', en: 'Paul and Anna are thirsty.', answer: 'haben', options: ['sind', 'hat', 'haben'], why: 'You “have” thirst, and Paul and Anna means “they”: haben.' },
      { id: 'question', prompt: '____', en: 'Do you have time? (to a friend)', answer: 'Hast du Zeit?', options: ['Hast du Zeit?', 'Tust du haben Zeit?'], why: 'Put the verb first. There is no word for “do”.' },
      { id: 'type-habe', prompt: 'Ich ____ Angst.', en: 'I am scared.', answer: 'habe', why: 'In German you “have” fear: ich habe Angst.' },
      { id: 'type-hast', prompt: '____ du Kinder?', en: 'Do you have children?', answer: 'hast', why: 'Du goes with hast.' },
      { id: 'type-hat', prompt: 'Er ____ Durst.', en: 'He is thirsty.', answer: 'hat', why: 'You “have” thirst, and er goes with hat.' },
      { id: 'type-haben', prompt: 'Wir ____ eine Wohnung.', en: 'We have a flat.', answer: 'haben', why: 'Wir goes with haben.' },
      { id: 'type-habt', prompt: 'Ihr ____ Zeit.', en: 'You all have time.', answer: 'habt', why: 'Ihr goes with habt.' },
    ],
  },
];

export function getLesson(id: string): GrammarLesson | undefined {
  return GRAMMAR_LESSONS.find((lesson) => lesson.id === id);
}
