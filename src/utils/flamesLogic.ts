export interface MatchData {
  pairs: { ai: number; bj: number; letter: string }[];
  cancelledA: Set<number>;
  cancelledB: Set<number>;
  lettersA: string[];
  lettersB: string[];
  remainingCount: number;
}

// Accents become plain letters (É -> E); anything that isn't A-Z is dropped.
export const toLetters = (name: string) => [
  ...name.normalize("NFD").toUpperCase().replace(/[^A-Z]/g, ""),
];

// Cancel each shared letter once, returning the cancelled indices and what's left.
export function getMatchedPairs(n1: string, n2: string): MatchData {
  const a = toLetters(n1);
  const b = toLetters(n2);
  const cancelledA = new Set<number>();
  const cancelledB = new Set<number>();
  const pairs: MatchData["pairs"] = [];

  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      if (!cancelledB.has(j) && a[i] === b[j]) {
        cancelledA.add(i);
        cancelledB.add(j);
        pairs.push({ ai: i, bj: j, letter: a[i] });
        break;
      }
    }
  }

  const remainingCount =
    a.length - cancelledA.size + (b.length - cancelledB.size);

  return {
    pairs,
    cancelledA,
    cancelledB,
    lettersA: a,
    lettersB: b,
    remainingCount,
  };
}

// Josephus walk over FLAMES: count off `count` letters, strike one, repeat until one survives.
export function getFlamesElimination(count: number): { order: number[]; finalIdx: number } {
  // count === 0 would make the modulo go negative, so use a fixed order.
  if (count === 0) return { order: [0, 2, 4, 1, 3], finalIdx: 5 };

  const letters = [0, 1, 2, 3, 4, 5];
  let idx = 0;
  const order: number[] = [];

  while (letters.length > 1) {
    idx = (idx + count - 1) % letters.length;
    order.push(letters[idx]);
    letters.splice(idx, 1);
    if (idx === letters.length) idx = 0;
  }

  return { order, finalIdx: letters[0] };
}
