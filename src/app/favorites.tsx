import { ScrollView, Text, View, ActivityIndicator } from "react-native";
import { useState, useEffect } from "react";
import * as AC from "@bacons/apple-colors";
import { useFavorites } from "@/contexts/favorites-context";
import { pokemonApi, PokemonListItem } from "@/utils/pokemon-api";
import { PokemonCard } from "@/components/pokemon-card";

export default function FavoritesScreen() {
  const { favorites } = useFavorites();
  const [favoritePokemon, setFavoritePokemon] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadFavorites();
  }, [favorites]);

  const loadFavorites = async () => {
    if (favorites.size === 0) {
      setFavoritePokemon([]);
      return;
    }

    setLoading(true);
    try {
      const pokemonData = await Promise.all(
        [...favorites].map(async (id) => {
          try {
            const pokemon = await pokemonApi.getPokemon(id);
            return {
              id: pokemon.id,
              name: pokemon.name,
              url: `https://pokeapi.co/api/v2/pokemon/${id}/`,
              types: pokemon.types,
            };
          } catch (error) {
            console.error(`Failed to load Pokemon ${id}:`, error);
            return null;
          }
        })
      );

      const validPokemon = pokemonData.filter((p): p is PokemonListItem & { types: any } => p !== null);
      setFavoritePokemon(validPokemon);
    } catch (error) {
      console.error('Failed to load favorite Pokemon:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: AC.systemBackground,
        }}
      >
        <ActivityIndicator size="large" color={AC.systemBlue} />
        <Text style={{ color: AC.label, marginTop: 16, fontSize: 16 }}>
          Loading favorites...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: AC.systemBackground
      }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={{ padding: 16, gap: 20 }}>
        <Text style={{
          fontSize: 32,
          fontWeight: 'bold',
          color: AC.label,
          textAlign: 'center'
        }}>
          Favorite Pokémon
        </Text>

        {favoritePokemon.length === 0 ? (
          <Text style={{
            fontSize: 16,
            color: AC.secondaryLabel,
            textAlign: 'center',
            marginTop: 40
          }}>
            {favorites.size === 0 ? "No favorite Pokémon yet. Start exploring and tap the heart icon on any Pokémon to add them here!" : "Loading your favorites..."}
          </Text>
        ) : (
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 16,
              justifyContent: 'space-between',
            }}
          >
            {favoritePokemon.map((pokemon) => (
              <View
                key={pokemon.id}
                style={{
                  width: '48%', // Two columns
                }}
              >
                <PokemonCard pokemon={pokemon} />
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}