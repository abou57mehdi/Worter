import test from 'node:test';
import assert from 'node:assert/strict';
import { canonicalText, dedupeKey, nounInfo, parseGender, stripArticle, withArticle } from '../german';

test('nouns lose their article and gain a capital', () => {
  const noun = { kind: 'word' as const, gender: 'm' as const, pos: 'noun' };
  assert.equal(canonicalText('der tisch', noun), 'Tisch');
  assert.equal(canonicalText(' Tisch ', noun), 'Tisch');
  assert.equal(canonicalText('leute', { kind: 'word', gender: '', pos: 'noun' }), 'Leute');
});

test('other words lose an accidental capital, but Sie keeps its own', () => {
  assert.equal(canonicalText('Gehen', { kind: 'word', gender: '', pos: 'verb' }), 'gehen');
  assert.equal(canonicalText('Sie', { kind: 'word', gender: '', pos: 'pronoun' }), 'Sie');
  assert.equal(canonicalText('Das Haus ist groß.', { kind: 'sentence', gender: '', pos: '' }), 'Das Haus ist groß.');
});

test('essen and Essen are different entries; sentences ignore case', () => {
  assert.notEqual(dedupeKey('essen'), dedupeKey('Essen'));
  assert.equal(dedupeKey('  Ich  muss LOS '), dedupeKey('ich muss los'));
});

test('articles are only stripped from a following word', () => {
  assert.equal(stripArticle('die Häuser'), 'Häuser');
  assert.equal(stripArticle('das'), 'das');
  assert.equal(parseGender('Die'), 'f');
  assert.equal(parseGender('plural'), '');
});

test('the article is only shown on the base form', () => {
  const house = { text: 'Haus', lemma: 'das Haus', gender: 'n' as const, plural: 'die Häuser' };
  assert.equal(withArticle(house), 'das Haus');
  assert.equal(withArticle({ ...house, text: 'Häuser' }), 'Häuser');
  assert.equal(nounInfo(house)?.plural, 'Häuser');
  assert.equal(withArticle({ text: 'gehen', lemma: 'gehen', gender: '', plural: '' }), 'gehen');
});
