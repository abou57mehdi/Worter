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
  {
    id: 'regular-verbs',
    title: 'Regular verbs',
    subtitle: 'One set of endings for most verbs',
    libraryWords: ['mache', 'machst', 'macht', 'wohne', 'wohnst', 'wohnt', 'lerne', 'lernst', 'lernt', 'komme', 'kommst', 'kommt'],
    cards: [
      {
        title: 'Swap the ending',
        body: 'Most verbs end in -en. Take that off and add the ending for each person. Machen means “to do” or “to make”.',
        examples: [
          { de: 'ich mach**e**', en: 'I do' },
          { de: 'du mach**st**', en: 'you do' },
          { de: 'er, sie, es mach**t**', en: 'he, she, it does' },
          { de: 'wir, sie, Sie mach**en**', en: 'we, they, you (polite) do' },
          { de: 'ihr mach**t**', en: 'you all do' },
        ],
      },
      {
        title: 'Use it everywhere',
        body: 'The same endings work for hundreds of verbs.',
        examples: [
          { de: 'Ich lern**e** Deutsch.', en: 'I learn German.' },
          { de: 'Du wohn**st** in Berlin.', en: 'You live in Berlin.' },
          { de: 'Sie trink**t** Kaffee.', en: 'She drinks coffee.' },
        ],
      },
      {
        title: 'Only one present tense',
        body: 'German has no “I am learning”. The simple form covers both.',
        examples: [
          { de: 'Ich **lerne**.', en: 'I learn. / I am learning.' },
          { de: 'Was **machst** du?', en: 'What are you doing?' },
        ],
      },
      {
        title: 'An extra e',
        body: 'When the part before -en ends in t or d, put an e before -st and -t. It is easier to say.',
        examples: [
          { de: 'du arbeit**est**', en: 'you work' },
          { de: 'er arbeit**et**', en: 'he works' },
          { de: 'sie find**et**', en: 'she finds' },
        ],
      },
      {
        title: 'Some change a vowel',
        body: 'It only happens with du and with er, sie, es. The other forms stay regular.',
        examples: [
          { de: 'ich spreche → er spr**i**cht', en: 'I speak → he speaks' },
          { de: 'ich fahre → er f**ä**hrt', en: 'I drive → he drives' },
          { de: 'ich esse → er **i**sst', en: 'I eat → he eats' },
        ],
      },
    ],
    exercises: [
      { id: 'ich-lerne', prompt: 'Ich ____ Deutsch.', en: 'I learn German.', answer: 'lerne', options: ['lerne', 'lernst', 'lernt'], why: 'Ich takes -e.' },
      { id: 'du-wohnst', prompt: 'Du ____ in Berlin.', en: 'You live in Berlin.', answer: 'wohnst', options: ['wohne', 'wohnst', 'wohnt'], why: 'Du takes -st.' },
      { id: 'sie-trinkt', prompt: 'Anna ____ Kaffee.', en: 'Anna drinks coffee.', answer: 'trinkt', options: ['trinke', 'trinkst', 'trinkt'], why: 'Anna is “she”, so -t.' },
      { id: 'wir-spielen', prompt: 'Wir ____ Fußball.', en: 'We play football.', answer: 'spielen', options: ['spiele', 'spielt', 'spielen'], why: 'Wir takes -en.' },
      { id: 'ihr-kommt', prompt: 'Ihr ____ aus Spanien.', en: 'You all come from Spain.', answer: 'kommt', options: ['kommt', 'kommen', 'kommst'], why: 'Ihr takes -t.' },
      { id: 'er-arbeitet', prompt: 'Er ____ heute.', en: 'He is working today.', answer: 'arbeitet', options: ['arbeite', 'arbeitt', 'arbeitet'], why: 'Arbeit- ends in t, so add an extra e: arbeitet.' },
      { id: 'er-spricht', prompt: 'Er ____ Deutsch.', en: 'He speaks German.', answer: 'spricht', options: ['sprecht', 'spricht', 'spreche'], why: 'Sprechen changes e to i with er: spricht.' },
      { id: 'ich-spreche', prompt: 'Ich ____ Englisch.', en: 'I speak English.', answer: 'spreche', options: ['spreche', 'spriche', 'spricht'], why: 'The vowel never changes with ich.' },
      { id: 'sie-faehrt', prompt: 'Sie ____ nach Hamburg.', en: 'She is driving to Hamburg.', answer: 'fährt', options: ['fahrt', 'fährt', 'fahre'], why: 'Fahren changes a to ä with sie (she): fährt.' },
      { id: 'am-learning', prompt: '____', en: 'I am learning.', answer: 'Ich lerne.', options: ['Ich lerne.', 'Ich bin lernen.'], why: 'There is only one present tense, with no word for “am”.' },
      { id: 'type-mache', prompt: 'Ich ____ Kaffee.', en: 'I make coffee. (machen)', answer: 'mache', why: 'Ich takes -e: mache.' },
      { id: 'type-machst', prompt: 'Was ____ du?', en: 'What are you doing? (machen)', answer: 'machst', why: 'Du takes -st: machst.' },
      { id: 'type-kommt', prompt: 'Paul ____ aus Berlin.', en: 'Paul comes from Berlin. (kommen)', answer: 'kommt', why: 'Paul is “he”, so -t: kommt.' },
      { id: 'type-wohnen', prompt: 'Wir ____ hier.', en: 'We live here. (wohnen)', answer: 'wohnen', why: 'Wir takes -en: wohnen.' },
      { id: 'type-arbeitest', prompt: 'Du ____ viel.', en: 'You work a lot. (arbeiten)', answer: 'arbeitest', why: 'Arbeit- ends in t, so add an extra e: arbeitest.' },
    ],
  },
  {
    id: 'word-order',
    title: 'Word order',
    subtitle: 'The verb comes second',
    libraryWords: ['heute', 'morgen', 'jetzt'],
    cards: [
      {
        title: 'The verb is number two',
        body: 'In a normal sentence, the verb is always the second part.',
        examples: [
          { de: 'Ich **trinke** Kaffee.', en: 'I drink coffee.' },
          { de: 'Mein Bruder **wohnt** hier.', en: 'My brother lives here.' },
        ],
      },
      {
        title: 'Starting with a time',
        body: 'You can put another part first. The verb stays second, so the person moves behind it.',
        examples: [
          { de: 'Ich **lerne** heute.', en: 'I am learning today.' },
          { de: 'Heute **lerne** ich.', en: 'Today I am learning.' },
          { de: 'Am Montag **arbeite** ich.', en: 'On Monday I work.' },
        ],
      },
      {
        title: 'When before where',
        body: 'Say the time first, then the place. English often does the opposite.',
        examples: [
          { de: 'Ich fahre **morgen** nach Berlin.', en: 'I am going to Berlin tomorrow.' },
          { de: 'Wir sind **heute** hier.', en: 'We are here today.' },
        ],
      },
      {
        title: 'Und, aber, oder',
        body: 'These mean “and”, “but” and “or”. They don’t count as a part, so normal order follows.',
        examples: [
          { de: 'Ich bin müde, **aber** ich lerne.', en: 'I am tired, but I am learning.' },
          { de: 'Er kocht **und** sie liest.', en: 'He cooks and she reads.' },
        ],
      },
    ],
    exercises: [
      { id: 'heute', prompt: 'Heute ____ Deutsch.', en: 'Today I am learning German.', answer: 'lerne ich', options: ['lerne ich', 'ich lerne'], why: 'Heute is first, so the verb comes next.' },
      { id: 'morgen', prompt: 'Morgen ____ Fußball.', en: 'Tomorrow we are playing football.', answer: 'spielen wir', options: ['wir spielen', 'spielen wir'], why: 'Morgen is first, so the verb comes next.' },
      { id: 'montag', prompt: 'Am Montag ____ Anna.', en: 'On Monday Anna works.', answer: 'arbeitet', options: ['arbeitet', 'arbeiten', 'arbeite'], why: 'Am Montag is one part. Then comes the verb, which matches Anna.' },
      { id: 'normal', prompt: '____ Kaffee.', en: 'I drink coffee.', answer: 'Ich trinke', options: ['Ich trinke', 'Ich Kaffee trinke'], why: 'The verb goes straight after ich.' },
      { id: 'bruder', prompt: 'Mein Bruder ____.', en: 'My brother lives here.', answer: 'wohnt hier', options: ['hier wohnt', 'wohnt hier'], why: 'Mein Bruder is the first part, so the verb comes next.' },
      { id: 'time-place', prompt: 'Ich fahre ____.', en: 'I am going to Berlin tomorrow.', answer: 'morgen nach Berlin', options: ['morgen nach Berlin', 'nach Berlin morgen'], why: 'Time comes before place.' },
      { id: 'time-place-2', prompt: 'Wir sind ____.', en: 'We are here today.', answer: 'heute hier', options: ['hier heute', 'heute hier'], why: 'Time comes before place.' },
      { id: 'aber', prompt: 'Ich bin müde, aber ____.', en: 'I am tired, but I am learning.', answer: 'ich lerne', options: ['lerne ich', 'ich lerne'], why: 'Aber doesn’t count as a part, so normal order follows.' },
      { id: 'und', prompt: 'Er kocht und ____.', en: 'He cooks and she reads.', answer: 'sie liest', options: ['sie liest', 'liest sie'], why: 'Und doesn’t count as a part, so normal order follows.' },
      { id: 'jetzt', prompt: '____', en: 'Now I am going home.', answer: 'Jetzt gehe ich nach Hause.', options: ['Jetzt ich gehe nach Hause.', 'Jetzt gehe ich nach Hause.'], why: 'Jetzt is first, so the verb comes next.' },
      { id: 'type-lerne', prompt: 'Heute ____ ich.', en: 'Today I am learning. (lernen)', answer: 'lerne', why: 'The verb is second and matches ich: lerne.' },
      { id: 'type-ich', prompt: 'Jetzt trinke ____ Kaffee.', en: 'Now I am drinking coffee.', answer: 'ich', why: 'The person moves behind the verb.' },
      { id: 'type-wir', prompt: 'Morgen kochen ____.', en: 'Tomorrow we are cooking.', answer: 'wir', why: 'The person moves behind the verb.' },
      { id: 'type-aber', prompt: 'Das Haus ist alt, ____ schön.', en: 'The house is old but beautiful.', answer: 'aber', why: 'Aber means “but”.' },
      { id: 'type-und', prompt: 'Anna ____ Paul sind hier.', en: 'Anna and Paul are here.', answer: 'und', why: 'Und means “and”.' },
    ],
  },
  {
    id: 'nicht-kein',
    title: 'Nicht, kein and questions',
    subtitle: 'Saying no and asking things',
    libraryWords: ['nicht', 'kein', 'keine'],
    cards: [
      {
        title: 'Nicht means “not”',
        body: 'It goes after the verb. German has no word for the English “do” in “don’t”.',
        examples: [
          { de: 'Ich bin **nicht** müde.', en: 'I am not tired.' },
          { de: 'Das ist **nicht** gut.', en: 'That is not good.' },
          { de: 'Er kommt **nicht**.', en: 'He is not coming.' },
        ],
      },
      {
        title: 'Kein means “not a” or “no”',
        body: 'Use it before a noun that would have ein, or no article at all. It takes the same endings as ein.',
        examples: [
          { de: 'Das ist {n|kein} Problem.', en: 'That is no problem.' },
          { de: 'Ich habe {f|keine} Zeit.', en: 'I have no time.' },
          { de: 'Wir haben **keine** Kinder.', en: 'We have no children.' },
        ],
      },
      {
        title: 'Yes or no questions',
        body: 'Put the verb first, then the person.',
        examples: [
          { de: '**Wohnst** du hier?', en: 'Do you live here?' },
          { de: '**Ist** das dein Auto?', en: 'Is that your car?' },
        ],
      },
      {
        title: 'Question words',
        body: 'They come first, and the verb is second as usual. Careful: wer is “who” and wo is “where”.',
        examples: [
          { de: '**Wer** ist das?', en: 'Who is that?' },
          { de: '**Wo** wohnst du?', en: 'Where do you live?' },
          { de: '**Was** machst du?', en: 'What are you doing?' },
          { de: '**Wann** kommt er?', en: 'When is he coming?' },
          { de: '**Warum** lernst du Deutsch?', en: 'Why are you learning German?' },
        ],
      },
    ],
    exercises: [
      { id: 'nicht-muede', prompt: 'Ich bin ____ müde.', en: 'I am not tired.', answer: 'nicht', options: ['nicht', 'kein', 'keine'], why: 'Müde is not a noun, so nicht.' },
      { id: 'keine-zeit', prompt: 'Ich habe ____ Zeit.', en: 'I have no time.', answer: 'keine', options: ['nicht', 'kein', 'keine'], why: 'Zeit is a die word, so keine.' },
      { id: 'kein-auto', prompt: 'Wir haben ____ Auto.', en: 'We don’t have a car.', answer: 'kein', options: ['nicht', 'kein', 'keine'], why: 'Auto is a das word, so kein.' },
      { id: 'keine-kinder', prompt: 'Sie haben ____ Kinder.', en: 'They have no children.', answer: 'keine', options: ['kein', 'keine', 'nicht'], why: 'In the plural it is always keine.' },
      { id: 'kommt-nicht', prompt: 'Er ____.', en: 'He is not coming.', answer: 'kommt nicht', options: ['nicht kommt', 'kommt nicht'], why: 'Nicht goes after the verb.' },
      { id: 'wer', prompt: '____ ist das?', en: 'Who is that?', answer: 'Wer', options: ['Wer', 'Wo', 'Was'], why: 'Wer means “who”, even though it sounds like “where”.' },
      { id: 'wo', prompt: '____ ist das Buch?', en: 'Where is the book?', answer: 'Wo', options: ['Wer', 'Wo', 'Wann'], why: 'Wo means “where”.' },
      { id: 'wann', prompt: '____ kommst du?', en: 'When are you coming?', answer: 'Wann', options: ['Warum', 'Wann', 'Was'], why: 'Wann means “when”.' },
      { id: 'yes-no', prompt: '____', en: 'Do you live here?', answer: 'Wohnst du hier?', options: ['Du wohnst hier?', 'Wohnst du hier?', 'Tust du hier wohnen?'], why: 'The verb goes first, with no word for “do”.' },
      { id: 'wo-order', prompt: 'Wo ____?', en: 'Where do you live?', answer: 'wohnst du', options: ['du wohnst', 'wohnst du'], why: 'After a question word comes the verb.' },
      { id: 'type-nicht', prompt: 'Das ist ____ gut.', en: 'That is not good.', answer: 'nicht', why: 'Gut is not a noun, so nicht.' },
      { id: 'type-kein', prompt: 'Das ist ____ Problem.', en: 'That is no problem. (das Problem)', answer: 'kein', why: 'Problem is a das word, so kein.' },
      { id: 'type-keine', prompt: 'Ich habe ____ Schwester.', en: 'I don’t have a sister. (die Schwester)', answer: 'keine', why: 'Schwester is a die word, so keine.' },
      { id: 'type-was', prompt: '____ ist das?', en: 'What is that?', answer: 'was', why: 'Was means “what”.' },
      { id: 'type-warum', prompt: '____ lernst du Deutsch?', en: 'Why are you learning German?', answer: 'warum', why: 'Warum means “why”.' },
    ],
  },
  {
    id: 'akkusativ',
    title: 'Den and einen',
    subtitle: 'When der changes (the accusative)',
    libraryWords: ['einen', 'keinen', 'meinen', 'mich', 'dich'],
    cards: [
      {
        title: 'Who does it, who gets it',
        body: 'Der is for the one doing something. When something is done to a der word, der becomes den.',
        examples: [
          { de: '{m|Der} Hund schläft.', en: 'The dog is sleeping.' },
          { de: 'Ich sehe {m|den} Hund.', en: 'I see the dog.' },
        ],
      },
      {
        title: 'Only der changes',
        body: 'Die, das and the plural stay exactly the same.',
        examples: [
          { de: 'Ich sehe {f|die} Frau.', en: 'I see the woman.' },
          { de: 'Ich sehe {n|das} Kind.', en: 'I see the child.' },
          { de: 'Ich sehe **die** Kinder.', en: 'I see the children.' },
        ],
      },
      {
        title: 'Ein becomes einen',
        body: 'Again, only with der words. Kein and mein work the same way.',
        examples: [
          { de: 'Ich habe {m|einen} Bruder.', en: 'I have a brother.' },
          { de: 'Ich habe {m|keinen} Hunger.', en: 'I am not hungry.' },
          { de: 'Er sucht {m|meinen} Schlüssel.', en: 'He is looking for my key.' },
        ],
      },
      {
        title: 'Not after sein',
        body: 'With “to be”, nothing is done to anyone. So der stays der.',
        examples: [
          { de: 'Das ist {m|der} Hund.', en: 'That is the dog.' },
          { de: 'Das ist {m|ein} Tisch.', en: 'That is a table.' },
        ],
      },
      {
        title: 'Me, you, him',
        body: 'These change too, just like I and me in English.',
        examples: [
          { de: 'Er sieht **mich**.', en: 'He sees me.' },
          { de: 'Ich liebe **dich**.', en: 'I love you.' },
          { de: 'Wir kennen **ihn**.', en: 'We know him.' },
        ],
      },
    ],
    exercises: [
      { id: 'den-hund', prompt: 'Ich sehe ____ Hund.', en: 'I see the dog. (der Hund)', answer: 'den', options: ['der', 'den', 'das'], why: 'The dog is being seen, so der becomes den.' },
      { id: 'der-hund', prompt: '____ Hund schläft.', en: 'The dog is sleeping. (der Hund)', answer: 'Der', options: ['Der', 'Den'], why: 'The dog is doing it, so der stays der.' },
      { id: 'die-frau', prompt: 'Ich sehe ____ Frau.', en: 'I see the woman. (die Frau)', answer: 'die', options: ['die', 'den', 'der'], why: 'Die never changes here. Only der does.' },
      { id: 'das-buch', prompt: 'Sie liest ____ Buch.', en: 'She is reading the book. (das Buch)', answer: 'das', options: ['den', 'das', 'der'], why: 'Das never changes here. Only der does.' },
      { id: 'einen-bruder', prompt: 'Ich habe ____ Bruder.', en: 'I have a brother. (der Bruder)', answer: 'einen', options: ['ein', 'eine', 'einen'], why: 'Bruder is a der word, so ein becomes einen.' },
      { id: 'eine-schwester', prompt: 'Er hat ____ Schwester.', en: 'He has a sister. (die Schwester)', answer: 'eine', options: ['ein', 'eine', 'einen'], why: 'Schwester is a die word, so eine stays the same.' },
      { id: 'ein-tisch', prompt: 'Das ist ____ Tisch.', en: 'That is a table. (der Tisch)', answer: 'ein', options: ['ein', 'einen'], why: 'After sein nothing changes.' },
      { id: 'keinen-hunger', prompt: 'Ich habe ____ Hunger.', en: 'I am not hungry. (der Hunger)', answer: 'keinen', options: ['kein', 'keine', 'keinen'], why: 'Hunger is a der word, so kein becomes keinen.' },
      { id: 'dich', prompt: 'Ich liebe ____.', en: 'I love you.', answer: 'dich', options: ['du', 'dich', 'mich'], why: 'Du becomes dich.' },
      { id: 'ihn', prompt: 'Wir kennen ____.', en: 'We know him.', answer: 'ihn', options: ['er', 'ihn', 'ihr'], why: 'Er becomes ihn.' },
      { id: 'type-den', prompt: 'Er kauft ____ Tisch.', en: 'He is buying the table. (der Tisch)', answer: 'den', why: 'The table is being bought, so der becomes den.' },
      { id: 'type-einen', prompt: 'Wir haben ____ Hund.', en: 'We have a dog. (der Hund)', answer: 'einen', why: 'Hund is a der word, so ein becomes einen.' },
      { id: 'type-ein', prompt: 'Ich habe ____ Auto.', en: 'I have a car. (das Auto)', answer: 'ein', why: 'Auto is a das word, so ein stays the same.' },
      { id: 'type-mich', prompt: 'Sie sieht ____.', en: 'She sees me.', answer: 'mich', why: 'Ich becomes mich.' },
      { id: 'type-der', prompt: 'Das ist ____ Schlüssel.', en: 'That is the key. (der Schlüssel)', answer: 'der', why: 'After sein nothing changes, so der.' },
    ],
  },
  {
    id: 'modal-verbs',
    title: 'Können, müssen, möchte',
    subtitle: 'Can, must and would like',
    libraryWords: ['kann', 'kannst', 'können', 'muss', 'musst', 'müssen', 'möchte', 'möchtest', 'möchten'],
    cards: [
      {
        title: 'Können: can',
        body: 'Ich and er have the same form, with no ending.',
        examples: [
          { de: 'ich, er, sie, es **kann**', en: 'I, he, she, it can' },
          { de: 'du **kannst**', en: 'you can' },
          { de: 'wir, sie, Sie **können**', en: 'we, they, you (polite) can' },
          { de: 'ihr **könnt**', en: 'you all can' },
        ],
      },
      {
        title: 'The other verb goes last',
        body: 'It waits at the very end of the sentence, in its basic form with -en.',
        examples: [
          { de: 'Ich **kann** gut **kochen**.', en: 'I can cook well.' },
          { de: '**Kannst** du mich **hören**?', en: 'Can you hear me?' },
        ],
      },
      {
        title: 'Müssen: must, have to',
        body: 'It follows the same pattern as können.',
        examples: [
          { de: 'Ich **muss** heute arbeiten.', en: 'I have to work today.' },
          { de: 'Du **musst** schlafen.', en: 'You have to sleep.' },
          { de: 'Wir **müssen** gehen.', en: 'We have to go.' },
        ],
      },
      {
        title: 'Möchte: would like',
        body: 'This is the polite way to ask for something. With a noun you need no second verb.',
        examples: [
          { de: 'Ich **möchte** einen Kaffee.', en: 'I would like a coffee.' },
          { de: '**Möchtest** du tanzen?', en: 'Would you like to dance?' },
          { de: 'Wir **möchten** zahlen.', en: 'We would like to pay.' },
        ],
      },
      {
        title: 'A trap: muss nicht',
        body: 'It does not mean “must not”. It means “don’t have to”.',
        examples: [
          { de: 'Du **musst nicht** kommen.', en: 'You don’t have to come.' },
        ],
      },
    ],
    exercises: [
      { id: 'ich-kann', prompt: 'Ich ____ schwimmen.', en: 'I can swim.', answer: 'kann', options: ['kann', 'kanne', 'können'], why: 'Ich goes with kann, with no ending.' },
      { id: 'er-kann', prompt: 'Er ____ gut kochen.', en: 'He can cook well.', answer: 'kann', options: ['kannt', 'kann', 'kannst'], why: 'Er has the same form as ich: kann.' },
      { id: 'wir-koennen', prompt: 'Wir ____ morgen kommen.', en: 'We can come tomorrow.', answer: 'können', options: ['kann', 'könnt', 'können'], why: 'Wir goes with können.' },
      { id: 'order', prompt: 'Ich kann ____.', en: 'I can speak German.', answer: 'Deutsch sprechen', options: ['sprechen Deutsch', 'Deutsch sprechen'], why: 'The second verb goes last.' },
      { id: 'basic-form', prompt: 'Sie muss heute ____.', en: 'She has to work today.', answer: 'arbeiten', options: ['arbeitet', 'arbeiten'], why: 'The second verb stays in its basic form.' },
      { id: 'du-musst', prompt: 'Du ____ schlafen.', en: 'You have to sleep.', answer: 'musst', options: ['muss', 'musst', 'müssen'], why: 'Du goes with musst.' },
      { id: 'wir-muessen', prompt: 'Wir ____ gehen.', en: 'We have to go.', answer: 'müssen', options: ['müssen', 'können', 'möchten'], why: 'Müssen means “have to”.' },
      { id: 'moechte-kaffee', prompt: 'Ich ____ einen Kaffee, bitte.', en: 'I would like a coffee, please.', answer: 'möchte', options: ['muss', 'möchte', 'möchtest'], why: 'Ich möchte is the polite way to order.' },
      { id: 'trap', prompt: '____', en: 'You don’t have to come.', answer: 'Du musst nicht kommen.', options: ['Du musst nicht kommen.', 'Du kannst nicht kommen.'], why: 'Muss nicht means “don’t have to”. Kannst nicht means “can’t”.' },
      { id: 'er-moechte', prompt: 'Er ____ tanzen.', en: 'He would like to dance.', answer: 'möchte', options: ['möchtet', 'möchte', 'möchten'], why: 'Er has the same form as ich: möchte.' },
      { id: 'type-kannst', prompt: '____ du mich hören?', en: 'Can you hear me?', answer: 'kannst', why: 'Du goes with kannst.' },
      { id: 'type-kann', prompt: 'Anna ____ gut singen.', en: 'Anna can sing well.', answer: 'kann', why: 'Anna is “she”, so kann.' },
      { id: 'type-muss', prompt: 'Ich ____ jetzt gehen.', en: 'I have to go now.', answer: 'muss', why: 'Ich goes with muss.' },
      { id: 'type-moechten', prompt: 'Wir ____ zahlen.', en: 'We would like to pay.', answer: 'möchten', why: 'Wir goes with möchten.' },
      { id: 'type-moechtest', prompt: '____ du Wasser?', en: 'Would you like water?', answer: 'möchtest', why: 'Du goes with möchtest.' },
    ],
  },
  {
    id: 'perfekt',
    title: 'Talking about the past',
    subtitle: 'What you did yesterday',
    libraryWords: ['gemacht', 'gesagt', 'gesehen', 'gegessen', 'gegangen', 'gekommen', 'war', 'hatte'],
    cards: [
      {
        title: 'Haben plus a past form',
        body: 'To talk about the past, use haben and put the past form at the end.',
        examples: [
          { de: 'Ich **habe** Deutsch **gelernt**.', en: 'I learned German.' },
          { de: 'Er **hat** Fußball **gespielt**.', en: 'He played football.' },
        ],
      },
      {
        title: 'Making the past form',
        body: 'For regular verbs, take off -en. Then put ge- in front and -t at the end.',
        examples: [
          { de: 'machen → **ge**mach**t**', en: 'to do → done' },
          { de: 'kaufen → **ge**kauf**t**', en: 'to buy → bought' },
          { de: 'kochen → **ge**koch**t**', en: 'to cook → cooked' },
        ],
      },
      {
        title: 'Some end in -en',
        body: 'These are irregular, so learn them one by one. Here are three common ones.',
        examples: [
          { de: 'sehen → **gesehen**', en: 'to see → seen' },
          { de: 'essen → **gegessen**', en: 'to eat → eaten' },
          { de: 'trinken → **getrunken**', en: 'to drink → drunk' },
        ],
      },
      {
        title: 'Going somewhere takes sein',
        body: 'Verbs for moving from one place to another use sein instead of haben.',
        examples: [
          { de: 'Ich **bin** nach Hause **gegangen**.', en: 'I went home.' },
          { de: 'Wir **sind** nach Berlin **gefahren**.', en: 'We drove to Berlin.' },
          { de: 'Sie **ist** heute **gekommen**.', en: 'She came today.' },
        ],
      },
      {
        title: 'Was and had',
        body: 'Sein and haben have a short past form of their own. Ich and er share it, and wir adds -en or -n.',
        examples: [
          { de: 'Ich **war** müde.', en: 'I was tired.' },
          { de: 'Wir **waren** in Berlin.', en: 'We were in Berlin.' },
          { de: 'Er **hatte** Hunger.', en: 'He was hungry.' },
        ],
      },
    ],
    exercises: [
      { id: 'habe-gelernt', prompt: 'Ich ____ Deutsch gelernt.', en: 'I learned German.', answer: 'habe', options: ['habe', 'bin', 'hat'], why: 'Lernen uses haben, and ich goes with habe.' },
      { id: 'gespielt', prompt: 'Er hat Fußball ____.', en: 'He played football.', answer: 'gespielt', options: ['spielt', 'gespielt', 'spielen'], why: 'The past form is ge- + spiel + -t.' },
      { id: 'order', prompt: 'Ich habe ____.', en: 'I bought a book.', answer: 'ein Buch gekauft', options: ['gekauft ein Buch', 'ein Buch gekauft'], why: 'The past form goes last.' },
      { id: 'bin-gegangen', prompt: 'Ich ____ nach Hause gegangen.', en: 'I went home.', answer: 'bin', options: ['habe', 'bin'], why: 'Going somewhere takes sein: ich bin.' },
      { id: 'sind-gefahren', prompt: 'Wir ____ nach Berlin gefahren.', en: 'We drove to Berlin.', answer: 'sind', options: ['haben', 'sind'], why: 'Going somewhere takes sein: wir sind.' },
      { id: 'gegessen', prompt: 'Wir haben Pizza ____.', en: 'We ate pizza.', answer: 'gegessen', options: ['geesst', 'gegessen', 'essen'], why: 'Essen is irregular: gegessen.' },
      { id: 'getrunken', prompt: 'Sie hat Kaffee ____.', en: 'She drank coffee.', answer: 'getrunken', options: ['getrinkt', 'getrunken', 'trinkt'], why: 'Trinken is irregular: getrunken.' },
      { id: 'hat-gesehen', prompt: 'Anna ____ den Film gesehen.', en: 'Anna saw the film.', answer: 'hat', options: ['ist', 'hat', 'habe'], why: 'Sehen uses haben, and Anna goes with hat.' },
      { id: 'war', prompt: 'Ich ____ müde.', en: 'I was tired.', answer: 'war', options: ['war', 'hatte', 'bin'], why: 'Ich war means “I was”.' },
      { id: 'hatte', prompt: 'Er ____ Hunger.', en: 'He was hungry.', answer: 'hatte', options: ['war', 'hatte', 'hat'], why: 'In German you “have” hunger, so hatte.' },
      { id: 'type-gemacht', prompt: 'Was hast du ____?', en: 'What did you do? (machen)', answer: 'gemacht', why: 'The past form is ge- + mach + -t.' },
      { id: 'type-gekocht', prompt: 'Paul hat ____.', en: 'Paul cooked. (kochen)', answer: 'gekocht', why: 'The past form is ge- + koch + -t.' },
      { id: 'type-ist', prompt: 'Sie ____ heute gekommen.', en: 'She came today.', answer: 'ist', why: 'Coming takes sein, and sie (she) goes with ist.' },
      { id: 'type-waren', prompt: 'Wir ____ in Berlin.', en: 'We were in Berlin.', answer: 'waren', why: 'Wir goes with waren.' },
      { id: 'type-gesehen', prompt: 'Ich habe Anna ____.', en: 'I saw Anna. (sehen)', answer: 'gesehen', why: 'Sehen is irregular: gesehen.' },
    ],
  },
];

export function getLesson(id: string): GrammarLesson | undefined {
  return GRAMMAR_LESSONS.find((lesson) => lesson.id === id);
}
