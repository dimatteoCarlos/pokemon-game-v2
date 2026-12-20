//------ Level (slider) constants ------------
export const LEVEL_MIN = 10;
export const LEVEL_MAX = 1000;
export const LEVEL_STEP = 3;

//------ Fisher-Yates shuffle: every permutation is equally likely; the input is not mutated ------
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

//------ Array of NON-repeated random numbers between min and max, with length arrLen ------
// The whole range is shuffled and the first arrLen items are taken: no while loop and
// uniform probability (extremes included). If the range holds fewer than arrLen numbers,
// only the available ones are returned.
export function rndNumArrayGen(arrLen = 10, max = 10, min = 1): number[] {
  const lo = Math.max(1, min);
  const hi = Math.min(1000, max);
  const pool = Array.from({ length: Math.max(0, hi - lo + 1) }, (_, i) => lo + i);
  return shuffle(pool).slice(0, arrLen);
}

//------ Difficulty name for a given level ------
export const rangeLevelFn = (
  level: number
):
  | 'Easiest'
  | 'Easier'
  | 'Easy'
  | 'Medium'
  | 'High'
  | 'Hard'
  | 'Hardest'
  | undefined => {
  if (level <= 10) {
    return 'Easiest';
  }
  if (level <= 50) {
    return 'Easier';
  }
  if (level <= 150) {
    return 'Easy';
  }
  if (level <= 250) return 'Medium';
  if (level <= 500) return 'High';
  if (level <= 750) return 'Hard';
  if (level > 750) return 'Hardest';
};

//------ Last level played, validated ------
// Use as useState(readStoredLevel) (pass the function, do not call it): React runs it only once.
export function readStoredLevel(fallback = LEVEL_MIN): number {
  const n = Number(localStorage.getItem('lastLevelPlayed'));
  return Number.isFinite(n) && n >= LEVEL_MIN && n <= LEVEL_MAX ? n : fallback;
}
