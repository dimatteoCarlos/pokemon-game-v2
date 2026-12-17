/**
 * Tipos compartidos del juego.
 * Separamos "lo que devuelve la API" (PokemonApiType) de "lo que usa la UI" (CardType):
 * la UI solo conoce CardType y no depende de la forma del JSON de PokeAPI.
 */

/** Carta del juego: un Pokémon ya listo para pintar. */
export type CardType = {
  id: number; // la API devuelve número, no string
  name: string;
  img: string; // sprites.other['official-artwork'].front_default
  anim: string; // clase de animación fija por carta
};

/** Subconjunto de la respuesta de https://pokeapi.co/api/v2/pokemon/{id} que usamos. */
export type PokemonApiType = {
  id: number;
  name: string;
  sprites: {
    other: {
      'official-artwork': { front_default: string | null };
    };
  };
};
