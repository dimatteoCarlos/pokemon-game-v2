import type { CardType, PokemonApiType } from '../types';

const URL_BASE = 'https://pokeapi.co/api/v2/pokemon/';
const ANIMS = ['slideInLeft', 'slideInRight', 'rotate', 'rotateL', 'bounce'];

// Session cache: going back to a level already played does not repeat the requests
const cache = new Map<number, CardType>();

/**
 * Fetches one Pokemon and maps it to a CardType.
 * The caller owns the AbortSignal: aborting it cancels the request and makes this
 * promise reject with an AbortError.
 */
export async function fetchPokemon(
  id: number,
  signal: AbortSignal
): Promise<CardType> {
  const cached = cache.get(id);
  if (cached) return cached;

  // Plain GET: no custom headers needed
  const res = await fetch(URL_BASE + id, { signal });

  // fetch only rejects on network errors, so HTTP errors must be thrown manually
  if (!res.ok) throw new Error(`PokeAPI ${res.status} (id ${id})`);

  // The annotation is a compile-time promise only: res.json() returns any
  const d: PokemonApiType = await res.json();

  const card: CardType = {
    id: d.id,
    name: d.name.trim().toLowerCase(),
    img: d.sprites.other['official-artwork'].front_default ?? '',
    // Picked once when the card is created, so it does not change on re-renders
    anim: ANIMS[Math.floor(Math.random() * ANIMS.length)],
  };
  // Only successful, non-aborted responses reach this line, so failures are never cached
  cache.set(id, card);
  return card;
}
