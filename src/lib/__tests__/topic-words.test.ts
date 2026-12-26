import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { coreItemInput, coreItemsToday } from '../core';
import { SUGGESTION_COUNT, cleanTopic, freshSuggestions, parseSuggestions, suggestTopicWords } from '../topic-words';

const entry = (word: string, extra: object = {}) => ({
  word, gender: 'n', plural: '', pos: 'noun', translation: 'x', example: 'Das ist es.', exampleMeaning: 'That is it.', ...extra,
});
const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
  delete process.env.GEMINI_API_KEY;
});

test('topics get one spelling', () => {
  assert.equal(cleanTopic('  Football,  Fans '), 'football fans');
  assert.equal(cleanTopic(' , '), '');
  assert.ok(cleanTopic('a'.repeat(100)).length <= 40);
});

test('suggestions are cleaned, and broken or repeated ones dropped', () => {
  const words = parseSuggestions(
    {
      words: [
        entry('das tor', { plural: 'die Tore' }),
        entry('Tor'),
        entry('spielen', { gender: '', plural: 'nonsense', pos: 'verb' }),
        entry('Ball', { example: '' }),
        entry('Fan', { translation: 'y'.repeat(200) }),
        null,
        'text',
      ],
    },
    'football',
  );
  assert.deepEqual(words.map((w) => [w.text, w.gender, w.plural]), [['Tor', 'n', 'Tore'], ['spielen', '', '']]);
  assert.throws(() => parseSuggestions({ words: [] }, 'x'), /No usable words/);
  assert.throws(() => parseSuggestions(null, 'x'), /No usable words/);
});

test('words the learner already has are left out, up to the page limit', () => {
  const words = parseSuggestions({ words: Array.from({ length: 30 }, (_, i) => entry('Wort' + i)) }, 'x');
  const fresh = freshSuggestions(words, new Set([words[0].key, words[2].key]));
  assert.equal(fresh.length, SUGGESTION_COUNT);
  assert.deepEqual(fresh.slice(0, 2).map((w) => w.text), ['Wort1', 'Wort3']);
});

test('the request names the topic and the words to avoid', async () => {
  let prompt = '';
  process.env.GEMINI_API_KEY = 'g';
  globalThis.fetch = (async (_url: unknown, init: { body: string }) => {
    prompt = JSON.parse(init.body).contents[0].parts[0].text;
    return Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify({ words: [entry('Tor')] }) }] } }] });
  }) as unknown as typeof fetch;
  assert.equal((await suggestTopicWords('football', ['Ball', 'Spiel']))[0].text, 'Tor');
  assert.match(prompt, /Topic: "football"/);
  assert.match(prompt, /\["Ball","Spiel"\]/);
});

test('a topic word counts towards the day, whatever its topic is called', () => {
  const [word] = parseSuggestions({ words: [entry('Tor')] }, 'known');
  const input = coreItemInput(word, false);
  assert.deepEqual(input.tags, ['core', 'topic:known']);
  const item = { tags: input.tags, show_id: null, episode_id: null, episodes_seen: [], created_at: new Date().toISOString() };
  assert.equal(coreItemsToday([item]).length, 1);
});
