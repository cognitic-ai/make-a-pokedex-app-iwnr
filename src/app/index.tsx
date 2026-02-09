import { ScrollView, Text, View, ActivityIndicator } from "react-native";
import { useState, useEffect } from "react";
import * as AC from "@bacons/apple-colors";
import { pokemonApi, PokemonListItem } from "@/utils/pokemon-api";
import { PokemonCard } from "@/components/pokemon-card";

export default function IndexRoute() {
  const [pokemonList, setPokemonList] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPokemon();
  }, []);

  const loadPokemon = async () => {
    try {
      setLoading(true);
      setError(null);
      const { results } = await pokemonApi.getPokemonList(151, 0); // First 151 Pokémon
      setPokemonList(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load Pokémon');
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
          Loading Pokémon...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: AC.systemBackground,
          padding: 20,
        }}
      >
        <Text style={{ color: AC.systemRed, fontSize: 18, textAlign: 'center' }}>
          {error}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        flex: 1,
        backgroundColor: AC.systemBackground,
      }}
    >
      <View style={{ padding: 16, gap: 20 }}>
        <Text
          style={{
            fontSize: 32,
            fontWeight: 'bold',
            color: AC.label,
            textAlign: 'center',
          }}
        >
          Pokédex
        </Text>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 16,
            justifyContent: 'space-between',
          }}
        >
          {pokemonList.map((pokemon) => (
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
      </View>
    </ScrollView>
  );
}
