import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chanceOfNone, openingOdds } from '../src/lib/odds.ts';

const choose = (n: number, k: number): number => (k > n ? 0 : k === 0 ? 1 : (choose(n - 1, k - 1) * n) / k);
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test('no matching cards never hits', () => {
  assert.deepEqual(openingOdds(18, 0, 0), { leave: 0, enter: 0, both: 0 });
});

test('a deck made only of matching cards always hits', () => {
  assert.equal(chanceOfNone(10, 10), 0);
});

test('matches the hypergeometric distribution for every slider position', () => {
  for (let deck = 10; deck <= 36; deck++)
    for (let hits = 0; hits <= 8; hits++) close(chanceOfNone(deck, hits), choose(deck - hits, 5) / choose(deck, 5));
});

test('"both" matches a brute-force count of hands', () => {
  const [deck, enter, leave] = [12, 2, 3];
  let hands = 0;
  let both = 0;
  for (let mask = 0; mask < 1 << deck; mask++) {
    const cards = [...Array(deck).keys()].filter((i) => mask & (1 << i));
    if (cards.length !== 5) continue;
    hands++;
    if (cards.some((c) => c < enter) && cards.some((c) => c >= enter && c < enter + leave)) both++;
  }
  close(openingOdds(deck, enter, leave).both, both / hands);
});
