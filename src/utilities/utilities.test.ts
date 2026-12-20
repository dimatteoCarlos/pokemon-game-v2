import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  LEVEL_MIN,
  rangeLevelFn,
  readStoredLevel,
  rndNumArrayGen,
  shuffle,
} from './utilities';

describe('rndNumArrayGen', () => {
  it('returns 10 unique ids inside the range', () => {
    const a = rndNumArrayGen(10, 50, 1);
    expect(new Set(a).size).toBe(10);
    expect(a.every((n) => n >= 1 && n <= 50)).toBe(true);
  });

  it('limits the length when the range is smaller than arrLen', () => {
    expect(rndNumArrayGen(10, 5, 1)).toHaveLength(5);
  });

  it('clamps the range to 1..1000', () => {
    const a = rndNumArrayGen(50, 5000, -20);
    expect(a.every((n) => n >= 1 && n <= 1000)).toBe(true);
  });

  it('returns an empty array when max < min', () => {
    expect(rndNumArrayGen(10, 3, 8)).toEqual([]);
  });

  it('can return both ends of the range (uniform extremes)', () => {
    // With a pool of 3 and 3 picks, every value must always be present
    for (let i = 0; i < 50; i++) {
      expect([...rndNumArrayGen(3, 3, 1)].sort()).toEqual([1, 2, 3]);
    }
  });
});

describe('shuffle', () => {
  it('keeps the same elements and does not mutate the input', () => {
    const src = [1, 2, 3, 4];
    const out = shuffle(src);
    expect([...out].sort()).toEqual([1, 2, 3, 4]);
    expect(src).toEqual([1, 2, 3, 4]);
  });
});

describe('rangeLevelFn', () => {
  it('maps levels to difficulty names', () => {
    expect(rangeLevelFn(10)).toBe('Easiest');
    expect(rangeLevelFn(250)).toBe('Medium');
    expect(rangeLevelFn(900)).toBe('Hardest');
  });
});

describe('readStoredLevel', () => {
  const stubStorage = (value: string | null) =>
    vi.stubGlobal('localStorage', { getItem: () => value });

  afterEach(() => vi.unstubAllGlobals());

  it('returns the stored level when it is valid', () => {
    stubStorage('250');
    expect(readStoredLevel()).toBe(250);
  });

  it.each([null, 'abc', '5', '99999', 'NaN'])(
    'falls back to LEVEL_MIN for invalid value %s',
    (value) => {
      stubStorage(value);
      expect(readStoredLevel()).toBe(LEVEL_MIN);
    }
  );
});
