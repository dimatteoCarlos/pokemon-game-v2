import { useCallback, useEffect, useState } from 'react';
import { fetchPokemon } from '../api/pokemon';
import { rndNumArrayGen } from '../utilities/utilities';
import type { CardType } from '../types';

// Discriminated union: each status carries only the data that makes sense for it
type RoundStateType =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; cards: CardType[] };

export function usePokemonRound(level: number, count = 10) {
  const [state, setState] = useState<RoundStateType>({ status: 'loading' });
  // Bumping this number re-runs the effect: used by "Retry" and "Play again"
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // One controller per effect run, so each round can be cancelled independently
    const ctrl = new AbortController();

    // Functional update: keeps the same object when already loading (avoids a useless render)
    setState((s) => (s.status === 'loading' ? s : { status: 'loading' }));

    const ids = rndNumArrayGen(count, level, 1);

    Promise.all(ids.map((id) => fetchPokemon(id, ctrl.signal)))
      // A single setState for the whole round -> a single render
      .then((cards) => setState({ status: 'ready', cards }))
      .catch((e: Error) => {
        // An abort is expected (level changed or unmount), not a real failure
        if (e.name !== 'AbortError') {
          setState({ status: 'error', message: e.message });
        }
      });

    // React runs this cleanup before the next run of the effect and on unmount
    return () => ctrl.abort();
  }, [level, count, attempt]);

  const restart = useCallback(() => setAttempt((a) => a + 1), []);

  return { ...state, restart };
}
