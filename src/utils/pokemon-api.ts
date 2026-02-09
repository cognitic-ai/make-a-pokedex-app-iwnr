export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  height: number;
  weight: number;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
}

export interface PokemonListItem {
  name: string;
  url: string;
  id: number;
}

const BASE_URL = 'https://pokeapi.co/api/v2';

export const pokemonApi = {
  // Get a list of Pokémon with pagination
  async getPokemonList(limit: number = 20, offset: number = 0): Promise<{
    results: PokemonListItem[];
    count: number;
  }> {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    const data = await response.json();

    // Extract ID from URL for each Pokémon
    const results = data.results.map((pokemon: any) => ({
      ...pokemon,
      id: parseInt(pokemon.url.split('/').slice(-2, -1)[0])
    }));

    return {
      results,
      count: data.count
    };
  },

  // Get detailed Pokémon data by ID or name
  async getPokemon(idOrName: string | number): Promise<Pokemon> {
    const response = await fetch(`${BASE_URL}/pokemon/${idOrName}`);
    if (!response.ok) {
      throw new Error(`Pokémon not found: ${idOrName}`);
    }
    return await response.json();
  },

  // Search Pokémon by name (client-side filtering for now)
  async searchPokemon(query: string): Promise<PokemonListItem[]> {
    // For a simple implementation, we'll fetch a larger list and filter
    const { results } = await this.getPokemonList(1000, 0);
    return results.filter(pokemon =>
      pokemon.name.toLowerCase().includes(query.toLowerCase())
    );
  }
};

// Type color mapping for UI
export const typeColors: Record<string, string> = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};