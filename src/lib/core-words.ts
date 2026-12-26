/**
 * The 500 most useful everyday words, in learning order. One word per line:
 * word | meaning | example | meaning of the example. Nouns carry their article
 * and, where there is one, their plural: "das Haus, Häuser".
 * Except for verbs, the example contains the word exactly as listed, so reviews
 * can turn it into a fill-in-the-blank card.
 */
export interface CoreTopic {
  title: string;
  /** Part of speech for words without an article. */
  pos: string;
  words: string;
}

export const CORE_TOPICS: CoreTopic[] = [
  {
    title: 'First words',
    pos: '',
    words: `
hallo|hello|Hallo, ich bin Anna.|Hello, I am Anna.
tschüss|bye|Tschüss, bis morgen!|Bye, see you tomorrow!
ja|yes|Ja, ich komme.|Yes, I am coming.
nein|no|Nein, das ist falsch.|No, that is wrong.
bitte|please, you're welcome|Einen Kaffee, bitte.|A coffee, please.
danke|thank you|Danke für die Hilfe.|Thank you for the help.
die Entschuldigung, Entschuldigungen|excuse me, apology|Entschuldigung, wo ist das Bad?|Excuse me, where is the bathroom?
es tut mir leid|I'm sorry|Es tut mir leid, Anna.|I'm sorry, Anna.
guten Morgen|good morning|Guten Morgen, Herr Weber.|Good morning, Mr Weber.
guten Tag|hello, good day|Guten Tag, Frau Klein.|Good day, Ms Klein.
guten Abend|good evening|Guten Abend, Paul.|Good evening, Paul.
gute Nacht|good night|Gute Nacht, Mama.|Good night, Mum.
bis später|see you later|Bis später, Tim!|See you later, Tim!
okay|okay|Okay, wir gehen.|Okay, let's go.
natürlich|of course|Natürlich, kein Problem.|Of course, no problem.
gern|gladly, with pleasure|Ich lese gern.|I like reading.
gut|good, well|Mir geht es gut.|I am fine.
schlecht|bad, badly|Das Wetter ist schlecht.|The weather is bad.
sehr|very|Das ist sehr gut.|That is very good.
viel|a lot, much|Ich arbeite viel.|I work a lot.
wenig|little, not much|Ich habe wenig Zeit.|I have little time.
mehr|more|Ich möchte mehr Brot.|I would like more bread.
weniger|less|Ich arbeite jetzt weniger.|I work less now.
auch|also, too|Ich auch.|Me too.
hier|here|Ich bin hier.|I am here.`,
  },
  {
    title: 'People',
    pos: '',
    words: `
ich|I|Ich bin Paul.|I am Paul.
du|you (a friend)|Und du?|And you?
er|he|Er ist mein Freund.|He is my friend.
sie|she, they|Heute kommt sie.|She is coming today.
es|it|Wo ist es?|Where is it?
wir|we|Wir wohnen hier.|We live here.
ihr|you all|Kommt ihr heute?|Are you all coming today?
Sie|you (polite)|Sind Sie Herr Weber?|Are you Mr Weber?
die Person, Personen|person|Sie ist eine nette Person.|She is a nice person.
Leute|people|Hier sind viele Leute.|There are a lot of people here.
der Mann, Männer|man, husband|Der Mann ist groß.|The man is tall.
die Frau, Frauen|woman, wife|Die Frau liest ein Buch.|The woman is reading a book.
das Kind, Kinder|child|Das Kind schläft.|The child is sleeping.
der Junge, Jungen|boy|Der Junge spielt.|The boy is playing.
das Mädchen, Mädchen|girl|Das Mädchen ist fünf.|The girl is five.
der Freund, Freunde|friend (male), boyfriend|Tim ist mein Freund.|Tim is my friend.
die Freundin, Freundinnen|friend (female), girlfriend|Anna ist meine Freundin.|Anna is my friend.
der Name, Namen|name|Mein Name ist Paul.|My name is Paul.
der Herr, Herren|gentleman, Mr|Der Herr wohnt hier.|The gentleman lives here.
mein|my|Das ist mein Haus.|That is my house.
dein|your (to a friend)|Ist das dein Auto?|Is that your car?
unser|our|Das ist unser Hund.|That is our dog.
jemand|someone|Ist da jemand?|Is anyone there?
niemand|nobody|Hier ist niemand.|There is nobody here.
man|one, you, people|Hier isst man gut.|You eat well here.`,
  },
  {
    title: 'Small words',
    pos: '',
    words: `
und|and|Anna und Paul sind hier.|Anna and Paul are here.
oder|or|Tee oder Kaffee?|Tea or coffee?
aber|but|Es ist teuer, aber gut.|It is expensive but good.
mit|with|Kaffee mit Milch, bitte.|Coffee with milk, please.
ohne|without|Kaffee ohne Zucker, bitte.|Coffee without sugar, please.
in|in|Ich wohne in Berlin.|I live in Berlin.
an|at, on|Das Bild ist an der Wand.|The picture is on the wall.
auf|on|Das Buch ist auf dem Tisch.|The book is on the table.
für|for|Das ist für dich.|This is for you.
von|from, of|Das ist ein Freund von mir.|That is a friend of mine.
zu|to, too|Ich gehe zu Anna.|I am going to Anna's.
aus|from, out of|Ich komme aus Spanien.|I come from Spain.
nach|to (a city), after|Ich fahre nach Berlin.|I am going to Berlin.
bei|at, near|Ich bin bei Paul.|I am at Paul's.
weil|because|Ich esse, weil ich Hunger habe.|I am eating because I am hungry.
wenn|when, if|Wenn es regnet, bleibe ich hier.|If it rains, I'll stay here.
wie|how, like|Wie geht es dir?|How are you?
dass|that|Ich glaube, dass er kommt.|I think that he is coming.
dieser|this|Dieser Kaffee ist gut.|This coffee is good.
andere|other|Ich möchte die andere Jacke.|I would like the other jacket.
alles|everything|Alles ist gut.|Everything is fine.
etwas|something|Möchtest du etwas trinken?|Would you like something to drink?
nichts|nothing|Ich sehe nichts.|I see nothing.
nur|only|Ich habe nur fünf Euro.|I only have five euros.
schon|already|Er ist schon da.|He is already there.`,
  },
  {
    title: 'Everyday verbs',
    pos: 'verb',
    words: `
sein|to be|Ich bin müde.|I am tired.
haben|to have|Ich habe einen Bruder.|I have a brother.
machen|to do, to make|Was machst du?|What are you doing?
gehen|to go|Ich gehe nach Hause.|I am going home.
kommen|to come|Kommst du mit?|Are you coming along?
wollen|to want|Ich will schlafen.|I want to sleep.
können|can, to be able to|Ich kann dich hören.|I can hear you.
müssen|must, to have to|Ich muss arbeiten.|I have to work.
sagen|to say|Was sagst du?|What are you saying?
wissen|to know (a fact)|Ich weiß es nicht.|I don't know.
sehen|to see|Ich kann nichts sehen.|I can't see anything.
geben|to give|Kannst du mir das Buch geben?|Can you give me the book?
sprechen|to speak|Ich möchte Deutsch sprechen.|I would like to speak German.
essen|to eat|Wir essen um acht.|We eat at eight.
trinken|to drink|Was möchtest du trinken?|What would you like to drink?
wohnen|to live (in a place)|Wir wohnen in Berlin.|We live in Berlin.
arbeiten|to work|Ich muss heute arbeiten.|I have to work today.
schlafen|to sleep|Das Baby muss schlafen.|The baby has to sleep.
kaufen|to buy|Ich muss Brot kaufen.|I have to buy bread.
brauchen|to need|Ich brauche Hilfe.|I need help.
mögen|to like|Ich mag Kaffee.|I like coffee.
hören|to hear, to listen|Ich höre Musik.|I am listening to music.
lesen|to read|Ich möchte ein Buch lesen.|I would like to read a book.
schreiben|to write|Kannst du das schreiben?|Can you write that?
nehmen|to take|Ich nehme den Bus.|I take the bus.`,
  },
  {
    title: 'Food and drink',
    pos: '',
    words: `
das Wasser|water|Ein Glas Wasser, bitte.|A glass of water, please.
das Brot, Brote|bread|Das Brot ist frisch.|The bread is fresh.
die Milch|milk|Die Milch ist kalt.|The milk is cold.
der Kaffee|coffee|Der Kaffee ist heiß.|The coffee is hot.
der Tee|tea|Ich trinke Tee.|I drink tea.
der Wein, Weine|wine|Der Wein ist aus Spanien.|The wine is from Spain.
das Bier, Biere|beer|Ein Bier, bitte.|A beer, please.
der Saft, Säfte|juice|Der Saft ist süß.|The juice is sweet.
das Fleisch|meat|Ich esse kein Fleisch.|I don't eat meat.
das Hähnchen, Hähnchen|chicken (to eat)|Das Hähnchen ist lecker.|The chicken is tasty.
der Fisch, Fische|fish|Heute gibt es Fisch.|There is fish today.
das Ei, Eier|egg|Ich esse ein Ei.|I am eating an egg.
der Käse|cheese|Ich mag Käse.|I like cheese.
der Reis|rice|Der Reis ist fertig.|The rice is ready.
die Kartoffel, Kartoffeln|potato|Die Kartoffel ist groß.|The potato is big.
das Gemüse|vegetables|Gemüse ist gesund.|Vegetables are healthy.
das Obst|fruit|Ich kaufe Obst.|I am buying fruit.
der Apfel, Äpfel|apple|Der Apfel ist rot.|The apple is red.
die Orange, Orangen|orange|Ich möchte eine Orange.|I would like an orange.
die Tomate, Tomaten|tomato|Die Tomate ist rot.|The tomato is red.
der Zucker|sugar|Ich trinke Kaffee ohne Zucker.|I drink coffee without sugar.
das Salz|salt|Wo ist das Salz?|Where is the salt?
das Essen|food, meal|Das Essen ist fertig.|The food is ready.
das Frühstück|breakfast|Das Frühstück ist um acht.|Breakfast is at eight.
das Abendessen|dinner|Das Abendessen ist um sieben.|Dinner is at seven.`,
  },
  {
    title: 'At home',
    pos: '',
    words: `
das Haus, Häuser|house|Das Haus ist klein.|The house is small.
die Wohnung, Wohnungen|flat|Die Wohnung ist teuer.|The flat is expensive.
das Zimmer, Zimmer|room|Das Zimmer ist groß.|The room is big.
die Küche, Küchen|kitchen|Mama ist in der Küche.|Mum is in the kitchen.
das Bad, Bäder|bathroom|Wo ist das Bad?|Where is the bathroom?
die Tür, Türen|door|Die Tür ist offen.|The door is open.
das Fenster, Fenster|window|Das Fenster ist offen.|The window is open.
der Tisch, Tische|table|Der Tisch ist neu.|The table is new.
der Stuhl, Stühle|chair|Der Stuhl ist alt.|The chair is old.
das Bett, Betten|bed|Ich bin im Bett.|I am in bed.
das Sofa, Sofas|sofa|Die Katze liegt auf dem Sofa.|The cat is lying on the sofa.
der Schlüssel, Schlüssel|key|Wo ist der Schlüssel?|Where is the key?
das Licht, Lichter|light|Das Licht ist an.|The light is on.
der Boden, Böden|floor|Der Boden ist sauber.|The floor is clean.
die Wand, Wände|wall|Die Wand ist weiß.|The wall is white.
die Treppe, Treppen|stairs|Die Treppe ist lang.|The staircase is long.
der Garten, Gärten|garden|Der Garten ist schön.|The garden is beautiful.
der Kühlschrank, Kühlschränke|fridge|Die Milch ist im Kühlschrank.|The milk is in the fridge.
das Glas, Gläser|glass|Das Glas ist leer.|The glass is empty.
der Teller, Teller|plate|Der Teller ist schmutzig.|The plate is dirty.
das Messer, Messer|knife|Ich brauche ein Messer.|I need a knife.
die Gabel, Gabeln|fork|Hier ist eine Gabel.|Here is a fork.
der Löffel, Löffel|spoon|Ich brauche einen Löffel.|I need a spoon.
die Flasche, Flaschen|bottle|Eine Flasche Wasser, bitte.|A bottle of water, please.
die Dusche, Duschen|shower|Die Dusche ist kalt.|The shower is cold.`,
  },
  {
    title: 'Time',
    pos: '',
    words: `
heute|today|Heute arbeite ich.|I am working today.
morgen|tomorrow|Er kommt morgen.|He is coming tomorrow.
gestern|yesterday|Gestern war ich müde.|I was tired yesterday.
jetzt|now|Ich muss jetzt gehen.|I have to go now.
der Tag, Tage|day|Es ist ein schöner Tag.|It is a beautiful day.
die Nacht, Nächte|night|Die Nacht ist lang.|The night is long.
der Abend, Abende|evening|Der Abend war schön.|The evening was nice.
die Woche, Wochen|week|Die Woche hat sieben Tage.|The week has seven days.
der Monat, Monate|month|Ich bleibe einen Monat.|I am staying for a month.
das Jahr, Jahre|year|Ein Jahr ist lang.|A year is long.
die Stunde, Stunden|hour|Ich warte eine Stunde.|I wait for an hour.
die Minute, Minuten|minute|Eine Minute, bitte.|One minute, please.
immer|always|Er ist immer müde.|He is always tired.
nie|never|Ich trinke nie Wein.|I never drink wine.
manchmal|sometimes|Manchmal koche ich.|Sometimes I cook.
vorher|before, beforehand|Ich esse vorher etwas.|I'll eat something beforehand.
danach|afterwards|Danach gehen wir nach Hause.|Afterwards we go home.
bald|soon|Ich komme bald.|I am coming soon.
der Montag, Montage|Monday|Heute ist Montag.|Today is Monday.
der Dienstag, Dienstage|Tuesday|Am Dienstag arbeite ich.|I work on Tuesday.
der Mittwoch, Mittwoche|Wednesday|Morgen ist Mittwoch.|Tomorrow is Wednesday.
der Donnerstag, Donnerstage|Thursday|Am Donnerstag habe ich Zeit.|I have time on Thursday.
der Freitag, Freitage|Friday|Endlich ist Freitag!|It is finally Friday!
der Samstag, Samstage|Saturday|Die Party ist am Samstag.|The party is on Saturday.
der Sonntag, Sonntage|Sunday|Am Sonntag schlafe ich lange.|I sleep late on Sunday.`,
  },
  {
    title: 'Numbers',
    pos: 'number',
    words: `
eins|one|Es ist eins.|It is one o'clock.
zwei|two|Ich habe zwei Katzen.|I have two cats.
drei|three|Wir sind drei.|There are three of us.
vier|four|Ein Tisch für vier, bitte.|A table for four, please.
fünf|five|Das macht fünf Euro.|That is five euros.
sechs|six|Hier sind sechs Eier.|Here are six eggs.
sieben|seven|Die Woche hat sieben Tage.|The week has seven days.
acht|eight|Es ist acht Uhr.|It is eight o'clock.
neun|nine|Ich arbeite ab neun Uhr.|I work from nine o'clock.
zehn|ten|Das kostet zehn Euro.|That costs ten euros.
elf|eleven|Mein Sohn ist elf.|My son is eleven.
zwölf|twelve|Das Jahr hat zwölf Monate.|The year has twelve months.
dreizehn|thirteen|Ich wohne in Nummer dreizehn.|I live at number thirteen.
vierzehn|fourteen|Sie ist vierzehn Jahre alt.|She is fourteen years old.
fünfzehn|fifteen|Ich warte fünfzehn Minuten.|I wait fifteen minutes.
zwanzig|twenty|Ich habe zwanzig Euro.|I have twenty euros.
dreißig|thirty|Heute sind es dreißig Grad.|It is thirty degrees today.
vierzig|forty|Mein Onkel ist vierzig.|My uncle is forty.
fünfzig|fifty|Das kostet fünfzig Euro.|That costs fifty euros.
sechzig|sixty|Eine Stunde hat sechzig Minuten.|An hour has sixty minutes.
siebzig|seventy|Meine Oma ist siebzig.|My grandma is seventy.
achtzig|eighty|Das Hotel kostet achtzig Euro.|The hotel costs eighty euros.
neunzig|ninety|Der Film dauert neunzig Minuten.|The film lasts ninety minutes.
hundert|a hundred|Hier sind hundert Leute.|There are a hundred people here.
tausend|a thousand|Das kostet tausend Euro.|That costs a thousand euros.`,
  },
  {
    title: 'Describing things',
    pos: 'adjective',
    words: `
groß|big, tall|Das Haus ist groß.|The house is big.
klein|small|Der Hund ist klein.|The dog is small.
neu|new|Das Auto ist neu.|The car is new.
alt|old|Das Buch ist alt.|The book is old.
jung|young|Mein Bruder ist jung.|My brother is young.
schön|beautiful, nice|Das Kleid ist schön.|The dress is beautiful.
hässlich|ugly|Das Sofa ist hässlich.|The sofa is ugly.
einfach|easy, simple|Die Prüfung ist einfach.|The exam is easy.
schwer|difficult, heavy|Deutsch ist nicht schwer.|German is not difficult.
teuer|expensive|Das Hotel ist teuer.|The hotel is expensive.
billig|cheap|Der Markt ist billig.|The market is cheap.
heiß|hot|Der Tee ist heiß.|The tea is hot.
kalt|cold|Das Wasser ist kalt.|The water is cold.
warm|warm|Heute ist es warm.|It is warm today.
schnell|fast|Der Zug ist schnell.|The train is fast.
langsam|slow|Der Bus ist langsam.|The bus is slow.
hoch|high|Der Berg ist hoch.|The mountain is high.
lang|long|Der Film ist lang.|The film is long.
kurz|short|Der Rock ist kurz.|The skirt is short.
glücklich|happy|Ich bin glücklich.|I am happy.
traurig|sad|Warum bist du traurig?|Why are you sad?
müde|tired|Paul ist müde.|Paul is tired.
wichtig|important|Das ist sehr wichtig.|That is very important.
lecker|tasty|Das Essen ist lecker.|The food is tasty.
richtig|right, correct|Das ist richtig.|That is correct.`,
  },
  {
    title: 'Family',
    pos: '',
    words: `
die Familie, Familien|family|Meine Familie ist groß.|My family is big.
die Mutter, Mütter|mother|Meine Mutter heißt Eva.|My mother is called Eva.
der Vater, Väter|father|Mein Vater arbeitet hier.|My father works here.
der Bruder, Brüder|brother|Mein Bruder ist groß.|My brother is tall.
die Schwester, Schwestern|sister|Ich habe eine Schwester.|I have a sister.
der Sohn, Söhne|son|Ihr Sohn ist zwei.|Her son is two.
die Tochter, Töchter|daughter|Meine Tochter lernt viel.|My daughter studies a lot.
der Opa, Opas|grandpa|Mein Opa wohnt im Dorf.|My grandpa lives in the village.
die Oma, Omas|grandma|Meine Oma kocht gut.|My grandma cooks well.
der Onkel, Onkel|uncle|Mein Onkel ist Arzt.|My uncle is a doctor.
die Tante, Tanten|aunt|Meine Tante wohnt in Köln.|My aunt lives in Cologne.
der Cousin, Cousins|cousin (male)|Mein Cousin ist nett.|My cousin is nice.
die Cousine, Cousinen|cousin (female)|Meine Cousine kommt heute.|My cousin is coming today.
der Ehemann, Ehemänner|husband|Ihr Ehemann ist nett.|Her husband is nice.
die Ehefrau, Ehefrauen|wife|Seine Ehefrau ist Lehrerin.|His wife is a teacher.
das Baby, Babys|baby|Das Baby schläft.|The baby is sleeping.
der Nachbar, Nachbarn|neighbour|Mein Nachbar hat einen Hund.|My neighbour has a dog.
der Hund, Hunde|dog|Der Hund ist schwarz.|The dog is black.
die Katze, Katzen|cat|Die Katze ist im Haus.|The cat is in the house.
Eltern|parents|Meine Eltern wohnen hier.|My parents live here.
Geschwister|brothers and sisters|Hast du Geschwister?|Do you have brothers or sisters?
der Geburtstag, Geburtstage|birthday|Heute ist mein Geburtstag.|Today is my birthday.
die Party, Partys|party|Die Party ist heute.|The party is today.
das Geschenk, Geschenke|present, gift|Das Geschenk ist für dich.|The present is for you.
die Hochzeit, Hochzeiten|wedding|Die Hochzeit ist im Sommer.|The wedding is in summer.`,
  },
  {
    title: 'More verbs',
    pos: 'verb',
    words: `
denken|to think|Ich muss an dich denken.|I have to think of you.
glauben|to believe, to think|Ich glaube, ja.|I think so.
verstehen|to understand|Ich verstehe nicht.|I don't understand.
kennen|to know (a person, a place)|Kennst du Anna?|Do you know Anna?
finden|to find|Ich kann den Schlüssel nicht finden.|I can't find the key.
suchen|to look for|Ich suche ein Hotel.|I am looking for a hotel.
warten|to wait|Du musst hier warten.|You have to wait here.
anrufen|to call, to phone|Ich muss Anna anrufen.|I have to call Anna.
ankommen|to arrive|Wann kommst du an?|When do you arrive?
bleiben|to stay|Ich möchte hier bleiben.|I would like to stay here.
fahren|to drive, to go|Wir fahren nach Hamburg.|We are going to Hamburg.
stellen|to put, to place|Ich stelle das Glas auf den Tisch.|I put the glass on the table.
bringen|to bring|Kannst du Brot bringen?|Can you bring bread?
tragen|to carry, to wear|Ich trage eine Jacke.|I am wearing a jacket.
öffnen|to open|Kannst du die Tür öffnen?|Can you open the door?
schließen|to close|Ich muss das Fenster schließen.|I have to close the window.
beginnen|to begin|Der Film beginnt jetzt.|The film is starting now.
aufhören|to stop|Ich möchte aufhören.|I would like to stop.
helfen|to help|Kannst du mir helfen?|Can you help me?
fragen|to ask|Darf ich etwas fragen?|May I ask something?
antworten|to answer|Er muss antworten.|He has to answer.
bezahlen|to pay|Ich möchte bezahlen.|I would like to pay.
lernen|to learn, to study|Ich möchte Deutsch lernen.|I would like to learn German.
spielen|to play|Die Kinder spielen im Garten.|The children are playing in the garden.
kochen|to cook|Ich kann gut kochen.|I can cook well.`,
  },
  {
    title: 'Town and travel',
    pos: '',
    words: `
die Stadt, Städte|city, town|Die Stadt ist schön.|The city is beautiful.
das Dorf, Dörfer|village|Das Dorf ist klein.|The village is small.
die Straße, Straßen|street|Die Straße ist lang.|The street is long.
der Platz, Plätze|square, place, seat|Ist der Platz frei?|Is this seat free?
das Geschäft, Geschäfte|shop|Das Geschäft ist geschlossen.|The shop is closed.
der Supermarkt, Supermärkte|supermarket|Wo ist der Supermarkt?|Where is the supermarket?
der Markt, Märkte|market|Der Markt ist am Samstag.|The market is on Saturday.
das Restaurant, Restaurants|restaurant|Das Restaurant ist teuer.|The restaurant is expensive.
das Hotel, Hotels|hotel|Das Hotel ist dort.|The hotel is there.
die Bank, Banken|bank|Die Bank ist geschlossen.|The bank is closed.
das Krankenhaus, Krankenhäuser|hospital|Sie ist im Krankenhaus.|She is in hospital.
die Apotheke, Apotheken|pharmacy|Gibt es hier eine Apotheke?|Is there a pharmacy here?
der Bahnhof, Bahnhöfe|station|Wo ist der Bahnhof?|Where is the station?
der Flughafen, Flughäfen|airport|Der Flughafen ist groß.|The airport is big.
der Zug, Züge|train|Der Zug kommt um zehn.|The train comes at ten.
der Bus, Busse|bus|Ich warte auf den Bus.|I am waiting for the bus.
das Auto, Autos|car|Mein Auto ist rot.|My car is red.
das Fahrrad, Fahrräder|bicycle|Mein Fahrrad ist alt.|My bicycle is old.
das Flugzeug, Flugzeuge|plane|Das Flugzeug ist groß.|The plane is big.
die Fahrkarte, Fahrkarten|ticket (train, bus)|Ich brauche eine Fahrkarte.|I need a ticket.
der Koffer, Koffer|suitcase|Mein Koffer ist blau.|My suitcase is blue.
die Reise, Reisen|trip, journey|Gute Reise!|Have a good trip!
der Strand, Strände|beach|Der Strand ist schön.|The beach is beautiful.
die Karte, Karten|card, map, ticket|Kann ich mit Karte bezahlen?|Can I pay by card?
das Land, Länder|country|Das Land ist groß.|The country is big.`,
  },
  {
    title: 'Body and health',
    pos: 'adjective',
    words: `
der Kopf, Köpfe|head|Mein Kopf tut weh.|My head hurts.
das Gesicht, Gesichter|face|Dein Gesicht ist rot.|Your face is red.
das Auge, Augen|eye|Mein Auge tut weh.|My eye hurts.
die Nase, Nasen|nose|Meine Nase ist kalt.|My nose is cold.
der Mund, Münder|mouth|Mein Mund ist trocken.|My mouth is dry.
der Zahn, Zähne|tooth|Der Zahn tut weh.|The tooth hurts.
das Ohr, Ohren|ear|Mein Ohr tut weh.|My ear hurts.
das Haar, Haare|hair|Ihr Haar ist lang.|Her hair is long.
der Hals, Hälse|neck, throat|Mein Hals tut weh.|My throat hurts.
der Arm, Arme|arm|Mein Arm tut weh.|My arm hurts.
die Hand, Hände|hand|Meine Hand ist kalt.|My hand is cold.
der Finger, Finger|finger|Mein Finger tut weh.|My finger hurts.
das Bein, Beine|leg|Mein Bein tut weh.|My leg hurts.
der Fuß, Füße|foot|Mein Fuß tut weh.|My foot hurts.
der Rücken, Rücken|back|Mein Rücken tut weh.|My back hurts.
der Bauch, Bäuche|stomach, belly|Mein Bauch tut weh.|My stomach hurts.
das Herz, Herzen|heart|Sie hat ein großes Herz.|She has a big heart.
Schmerzen|pain|Ich habe Schmerzen.|I am in pain.
das Fieber|fever|Das Kind hat Fieber.|The child has a fever.
der Arzt, Ärzte|doctor|Ich brauche einen Arzt.|I need a doctor.
das Medikament, Medikamente|medicine|Ich nehme ein Medikament.|I am taking a medicine.
krank|ill|Ich bin heute krank.|I am ill today.
gesund|healthy|Obst ist gesund.|Fruit is healthy.
der Hunger|hunger|Ich habe Hunger.|I am hungry.
der Durst|thirst|Ich habe Durst.|I am thirsty.`,
  },
  {
    title: 'Questions and places',
    pos: '',
    words: `
was|what|Was ist das?|What is that?
wer|who|Wer ist das?|Who is that?
wo|where|Wo wohnst du?|Where do you live?
wann|when|Wann kommst du?|When are you coming?
warum|why|Warum nicht?|Why not?
woher|where from|Woher kommst du?|Where are you from?
wohin|where to|Wohin gehst du?|Where are you going?
welcher|which|Welcher Tag ist heute?|What day is it today?
dort|there|Das Hotel ist dort.|The hotel is there.
noch|still, another|Er schläft noch.|He is still sleeping.
oben|upstairs, at the top|Das Bad ist oben.|The bathroom is upstairs.
unten|downstairs, at the bottom|Die Küche ist unten.|The kitchen is downstairs.
links|left|Das Hotel ist links.|The hotel is on the left.
rechts|right|Die Bank ist rechts.|The bank is on the right.
neben|next to|Das Café ist neben der Bank.|The café is next to the bank.
zwischen|between|Es ist zwischen Bank und Hotel.|It is between the bank and the hotel.
über|over, about|Die Lampe ist über dem Tisch.|The lamp is above the table.
unter|under|Die Katze ist unter dem Bett.|The cat is under the bed.
vor|in front of, before, ago|Das Auto ist vor dem Haus.|The car is in front of the house.
hinter|behind|Der Garten ist hinter dem Haus.|The garden is behind the house.
fast|almost|Es ist fast zwei Uhr.|It is almost two o'clock.
vielleicht|maybe|Vielleicht morgen.|Maybe tomorrow.
genug|enough|Ich habe genug Geld.|I have enough money.
draußen|outside|Die Kinder sind draußen.|The children are outside.
zusammen|together|Wir essen zusammen.|We eat together.`,
  },
  {
    title: 'Clothes and colours',
    pos: 'adjective',
    words: `
die Kleidung|clothes|Ich kaufe neue Kleidung.|I am buying new clothes.
das Hemd, Hemden|shirt|Das Hemd ist weiß.|The shirt is white.
das T-Shirt, T-Shirts|T-shirt|Das T-Shirt ist rot.|The T-shirt is red.
die Hose, Hosen|trousers|Die Hose ist lang.|The trousers are long.
der Rock, Röcke|skirt|Der Rock ist kurz.|The skirt is short.
das Kleid, Kleider|dress|Dein Kleid ist schön.|Your dress is beautiful.
der Schuh, Schuhe|shoe|Wo ist mein Schuh?|Where is my shoe?
die Socke, Socken|sock|Wo ist die andere Socke?|Where is the other sock?
der Mantel, Mäntel|coat|Der Mantel ist warm.|The coat is warm.
die Jacke, Jacken|jacket|Meine Jacke ist schwarz.|My jacket is black.
der Hut, Hüte|hat|Der Mann trägt einen Hut.|The man is wearing a hat.
die Tasche, Taschen|bag, pocket|Meine Tasche ist hier.|My bag is here.
die Brille, Brillen|glasses|Ich brauche meine Brille.|I need my glasses.
die Uhr, Uhren|watch, clock|Meine Uhr ist neu.|My watch is new.
die Farbe, Farben|colour|Welche Farbe magst du?|Which colour do you like?
rot|red|Das Auto ist rot.|The car is red.
blau|blue|Das Meer ist blau.|The sea is blue.
grün|green|Der Baum ist grün.|The tree is green.
gelb|yellow|Die Sonne ist gelb.|The sun is yellow.
schwarz|black|Die Katze ist schwarz.|The cat is black.
weiß|white|Der Schnee ist weiß.|The snow is white.
grau|grey|Der Himmel ist grau.|The sky is grey.
braun|brown|Der Hund ist braun.|The dog is brown.
rosa|pink|Das Kleid ist rosa.|The dress is pink.
dunkel|dark|Es ist schon dunkel.|It is already dark.`,
  },
  {
    title: 'Even more verbs',
    pos: 'verb',
    words: `
fühlen|to feel|Ich kann nichts fühlen.|I can't feel anything.
vergessen|to forget|Ich will das nicht vergessen.|I don't want to forget that.
verlieren|to lose|Wir dürfen nicht verlieren.|We must not lose.
gewinnen|to win|Wir wollen gewinnen.|We want to win.
benutzen|to use|Kann ich dein Handy benutzen?|Can I use your mobile?
ändern|to change|Ich möchte das ändern.|I would like to change that.
folgen|to follow|Du kannst mir folgen.|You can follow me.
lassen|to let, to leave|Du kannst den Koffer hier lassen.|You can leave the suitcase here.
zeigen|to show|Kannst du mir das zeigen?|Can you show me that?
studieren|to study (at university)|Sie möchte in Berlin studieren.|She would like to study in Berlin.
reisen|to travel|Ich möchte viel reisen.|I would like to travel a lot.
laufen|to run, to walk|Ich kann nicht laufen.|I can't walk.
schwimmen|to swim|Ich kann schwimmen.|I can swim.
tanzen|to dance|Möchtest du tanzen?|Would you like to dance?
singen|to sing|Sie kann gut singen.|She can sing well.
lachen|to laugh|Wir müssen lachen.|We have to laugh.
weinen|to cry|Du musst nicht weinen.|You don't have to cry.
putzen|to clean|Ich muss das Bad putzen.|I have to clean the bathroom.
waschen|to wash|Ich muss die Hose waschen.|I have to wash the trousers.
verkaufen|to sell|Ich möchte mein Auto verkaufen.|I would like to sell my car.
sterben|to die|Ich will nicht sterben.|I don't want to die.
treffen|to meet|Wir treffen Anna um acht.|We are meeting Anna at eight.
lieben|to love|Ich liebe dich.|I love you.
sitzen|to sit|Wir sitzen im Garten.|We are sitting in the garden.
stehen|to stand|Sie stehen vor dem Haus.|They are standing in front of the house.`,
  },
  {
    title: 'Work and school',
    pos: '',
    words: `
die Arbeit, Arbeiten|work|Ich habe viel Arbeit.|I have a lot of work.
das Büro, Büros|office|Ich bin im Büro.|I am at the office.
der Chef, Chefs|boss|Mein Chef ist nett.|My boss is nice.
der Kollege, Kollegen|colleague|Er ist mein Kollege.|He is my colleague.
die Firma, Firmen|company|Die Firma ist groß.|The company is big.
die Besprechung, Besprechungen|meeting|Die Besprechung ist um drei.|The meeting is at three.
der Computer, Computer|computer|Mein Computer ist langsam.|My computer is slow.
das Telefon, Telefone|telephone|Das Telefon ist neu.|The telephone is new.
das Handy, Handys|mobile phone|Wo ist mein Handy?|Where is my mobile?
die E-Mail, E-Mails|email|Ich schreibe eine E-Mail.|I am writing an email.
die Schule, Schulen|school|Die Schule beginnt um acht.|School starts at eight.
die Universität, Universitäten|university|Die Universität ist alt.|The university is old.
der Lehrer, Lehrer|teacher|Der Lehrer spricht langsam.|The teacher speaks slowly.
der Student, Studenten|student|Ich bin Student.|I am a student.
der Unterricht|lessons, class|Der Unterricht beginnt um neun.|Class starts at nine.
das Buch, Bücher|book|Ich lese ein Buch.|I am reading a book.
das Heft, Hefte|notebook|Mein Heft ist blau.|My notebook is blue.
der Stift, Stifte|pen, pencil|Hast du einen Stift?|Do you have a pen?
das Papier, Papiere|paper|Ich brauche Papier.|I need paper.
die Prüfung, Prüfungen|exam|Morgen habe ich eine Prüfung.|I have an exam tomorrow.
die Frage, Fragen|question|Ich habe eine Frage.|I have a question.
die Antwort, Antworten|answer|Die Antwort ist richtig.|The answer is correct.
die Sprache, Sprachen|language|Deutsch ist eine schöne Sprache.|German is a beautiful language.
das Wort, Wörter|word|Das Wort ist neu.|The word is new.
der Satz, Sätze|sentence|Der Satz ist kurz.|The sentence is short.`,
  },
  {
    title: 'Nature and weather',
    pos: '',
    words: `
das Wetter|weather|Das Wetter ist schön.|The weather is nice.
die Sonne|sun|Die Sonne scheint.|The sun is shining.
der Regen|rain|Ich mag keinen Regen.|I don't like rain.
der Schnee|snow|Der Schnee ist weiß.|The snow is white.
der Wind, Winde|wind|Der Wind ist stark.|The wind is strong.
die Wolke, Wolken|cloud|Die Wolke ist grau.|The cloud is grey.
der Himmel, Himmel|sky|Der Himmel ist blau.|The sky is blue.
die Hitze|heat|Ich mag die Hitze nicht.|I don't like the heat.
das Meer, Meere|sea|Das Meer ist ruhig.|The sea is calm.
der Fluss, Flüsse|river|Der Fluss ist lang.|The river is long.
der Berg, Berge|mountain|Der Berg ist hoch.|The mountain is high.
der Wald, Wälder|forest|Der Wald ist dunkel.|The forest is dark.
der Baum, Bäume|tree|Der Baum ist sehr alt.|The tree is very old.
die Blume, Blumen|flower|Die Blume ist rot.|The flower is red.
das Tier, Tiere|animal|Welches Tier magst du?|Which animal do you like?
der Vogel, Vögel|bird|Der Vogel singt.|The bird is singing.
das Pferd, Pferde|horse|Das Pferd ist schnell.|The horse is fast.
der See, Seen|lake|Der See ist kalt.|The lake is cold.
der Frühling, Frühlinge|spring|Ich mag den Frühling.|I like spring.
der Sommer, Sommer|summer|Der Sommer ist heiß.|Summer is hot.
der Herbst, Herbste|autumn|Im Herbst regnet es viel.|It rains a lot in autumn.
der Winter, Winter|winter|Der Winter ist kalt.|Winter is cold.
die Welt, Welten|world|Die Welt ist groß.|The world is big.
der Mond, Monde|moon|Der Mond ist schön heute.|The moon is beautiful today.
das Feuer, Feuer|fire|Das Feuer ist heiß.|The fire is hot.`,
  },
  {
    title: 'Describing more',
    pos: 'adjective',
    words: `
offen|open|Die Bank ist offen.|The bank is open.
geschlossen|closed|Das Museum ist geschlossen.|The museum is closed.
voll|full|Das Glas ist voll.|The glass is full.
leer|empty|Die Flasche ist leer.|The bottle is empty.
sauber|clean|Das Bad ist sauber.|The bathroom is clean.
schmutzig|dirty|Der Boden ist schmutzig.|The floor is dirty.
stark|strong|Mein Bruder ist stark.|My brother is strong.
schwach|weak|Ich bin noch schwach.|I am still weak.
reich|rich|Sein Vater ist reich.|His father is rich.
arm|poor|Die Familie ist arm.|The family is poor.
nett|nice, kind|Dein Freund ist nett.|Your friend is nice.
klug|clever|Sie ist sehr klug.|She is very clever.
ruhig|calm, quiet|Das Dorf ist ruhig.|The village is quiet.
nervös|nervous|Ich bin nervös.|I am nervous.
wütend|angry|Mein Vater ist wütend.|My father is angry.
zufrieden|satisfied, content|Ich bin zufrieden.|I am satisfied.
beschäftigt|busy|Ich bin heute beschäftigt.|I am busy today.
frei|free|Bist du morgen frei?|Are you free tomorrow?
sicher|sure, safe|Bist du sicher?|Are you sure?
gefährlich|dangerous|Der Fluss ist gefährlich.|The river is dangerous.
möglich|possible|Das ist nicht möglich.|That is not possible.
anders|different|Dieser Kaffee schmeckt anders.|This coffee tastes different.
gleich|same, in a moment|Die Hemden sind gleich.|The shirts are the same.
letzte|last|Das ist der letzte Zug.|That is the last train.
erste|first|Das ist der erste Tag.|This is the first day.`,
  },
  {
    title: 'Life and ideas',
    pos: '',
    words: `
das Leben, Leben|life|Das Leben ist schön.|Life is beautiful.
das Ding, Dinge|thing|Was ist das für ein Ding?|What kind of thing is that?
das Problem, Probleme|problem|Das ist kein Problem.|That is no problem.
die Idee, Ideen|idea|Das ist eine gute Idee.|That is a good idea.
die Wahrheit, Wahrheiten|truth|Das ist die Wahrheit.|That is the truth.
das Geld|money|Ich habe kein Geld.|I have no money.
der Preis, Preise|price, prize|Der Preis ist hoch.|The price is high.
die Rechnung, Rechnungen|bill|Die Rechnung, bitte.|The bill, please.
der Film, Filme|film|Der Film ist gut.|The film is good.
die Serie, Serien|series, show|Ich sehe eine Serie.|I am watching a series.
die Musik|music|Die Musik ist laut.|The music is loud.
das Lied, Lieder|song|Ich mag das Lied.|I like the song.
das Foto, Fotos|photo|Das Foto ist schön.|The photo is nice.
das Spiel, Spiele|game|Das Spiel ist einfach.|The game is easy.
der Sport|sport|Ich mache viel Sport.|I do a lot of sport.
der Fußball, Fußbälle|football|Wir spielen Fußball.|We play football.
die Nachricht, Nachrichten|message, news|Ich habe eine Nachricht.|I have a message.
die Geschichte, Geschichten|story, history|Die Geschichte ist traurig.|The story is sad.
die Liebe|love|Die Liebe ist schön.|Love is beautiful.
das Glück|luck, happiness|Viel Glück!|Good luck!
die Angst, Ängste|fear|Ich habe Angst.|I am scared.
die Hilfe, Hilfen|help|Ich brauche Hilfe.|I need help.
der Ort, Orte|place|Das ist ein schöner Ort.|That is a beautiful place.
das Ende, Enden|end|Das Ende ist gut.|The ending is good.
die Zeit, Zeiten|time|Ich habe keine Zeit.|I have no time.`,
  },
];
