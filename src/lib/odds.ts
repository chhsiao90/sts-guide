export const HAND_SIZE = 5;

/** Chance that an opening hand contains none of `hits` cards in a `deck`-card deck. */
export function chanceOfNone(deck: number, hits: number): number {
  let p = 1;
  for (let i = 0; i < HAND_SIZE; i++) p *= Math.max(0, deck - hits - i) / (deck - i);
  return p;
}

export interface Odds {
  leave: number;
  enter: number;
  both: number;
}

export function openingOdds(deck: number, enter: number, leave: number): Odds {
  const noLeave = chanceOfNone(deck, leave);
  const noEnter = chanceOfNone(deck, enter);
  return {
    leave: 1 - noLeave,
    enter: 1 - noEnter,
    both: Math.max(0, 1 - noLeave - noEnter + chanceOfNone(deck, enter + leave)),
  };
}
