/**
 * Shared game types.
 * "What the API returns" (PokemonApiType) is kept apart from "what the UI uses" (CardType):
 * the UI only knows CardType and does not depend on the shape of the PokeAPI JSON.
 */

/** Game card: a Pokemon ready to be rendered. */
export type CardType = {
  id: number; // the API returns a number, not a string
  name: string;
  img: string; // sprites.other['official-artwork'].front_default
  anim: string; // animation class, fixed per card
};

/** Subset of the https://pokeapi.co/api/v2/pokemon/{id} response that we use. */
export type PokemonApiType = {
  id: number;
  name: string;
  sprites: {
    other: {
      'official-artwork': { front_default: string | null };
    };
  };
};
