import { ScrollView, Text, View, TextInput, ActivityIndicator } from "react-native";
import { useState, useEffect, useCallback } from "react";
import * as AC from "@bacons/apple-colors";
import { pokemonApi, PokemonListItem } from "@/utils/pokemon-api";
import { PokemonCard } from "@/components/pokemon-card";

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim()) {
        performSearch(searchQuery.trim());
      } else {
        setSearchResults([]);
        setError(null);
      }
    }, 500); // 500ms delay

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const performSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const results = await pokemonApi.searchPokemon(query);
      setSearchResults(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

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
          Search Pokémon
        </Text>

        <TextInput
          style={{
            backgroundColor: AC.secondarySystemBackground,
            padding: 16,
            borderRadius: 12,
            borderCurve: 'continuous',
            fontSize: 16,
            color: AC.label
          }}
          placeholder="Search for a Pokémon..."
          placeholderTextColor={AC.placeholderText}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="none"
          autoCorrect={false}
        />

        {loading && (
          <View style={{ alignItems: 'center', paddingVertical: 20 }}>
            <ActivityIndicator size="large" color={AC.systemBlue} />
            <Text style={{ color: AC.secondaryLabel, marginTop: 8 }}>
              Searching...
            </Text>
          </View>
        )}

        {error && (
          <Text style={{
            fontSize: 16,
            color: AC.systemRed,
            textAlign: 'center'
          }}>
            {error}
          </Text>
        )}

        {!loading && !error && searchQuery && searchResults.length === 0 && (
          <Text style={{
            fontSize: 16,
            color: AC.secondaryLabel,
            textAlign: 'center'
          }}>
            No Pokémon found matching "{searchQuery}"
          </Text>
        )}

        {!loading && !searchQuery && (
          <Text style={{
            fontSize: 16,
            color: AC.secondaryLabel,
            textAlign: 'center'
          }}>
            Enter a Pokémon name to search
          </Text>
        )}

        {searchResults.length > 0 && (
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 16,
              justifyContent: 'space-between',
            }}
          >
            {searchResults.map((pokemon) => (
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