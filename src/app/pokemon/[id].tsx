import { ScrollView, Text, View, ActivityIndicator, Pressable } from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { useState, useEffect } from "react";
import { Image } from "expo-image";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import * as AC from "@bacons/apple-colors";
import { pokemonApi, Pokemon, typeColors } from "@/utils/pokemon-api";
import { useFavorites } from "@/contexts/favorites-context";

export default function PokemonDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    if (id) {
      loadPokemon(id);
    }
  }, [id]);

  const loadPokemon = async (pokemonId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await pokemonApi.getPokemon(pokemonId);
      setPokemon(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load Pokémon');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ title: "Loading..." }} />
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
      </>
    );
  }

  if (error || !pokemon) {
    return (
      <>
        <Stack.Screen options={{ title: "Error" }} />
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
            {error || 'Pokémon not found'}
          </Text>
        </View>
      </>
    );
  }

  const paddedId = pokemon.id.toString().padStart(3, '0');

  return (
    <>
      <Stack.Screen
        options={{
          title: pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1),
          headerLargeTitle: true,
          headerRight: () => (
            <Pressable
              onPress={() => toggleFavorite(pokemon.id)}
              style={{
                padding: 8,
              }}
            >
              <MaterialIcons
                name={isFavorite(pokemon.id) ? "favorite" : "favorite-border"}
                size={24}
                color={isFavorite(pokemon.id) ? AC.systemRed : AC.label}
              />
            </Pressable>
          ),
        }}
      />
      <ScrollView
        style={{
          flex: 1,
          backgroundColor: AC.systemBackground,
        }}
        contentInsetAdjustmentBehavior="automatic"
      >
        <View style={{ padding: 20, gap: 24 }}>
          {/* Main Image and Basic Info */}
          <View
            style={{
              backgroundColor: AC.secondarySystemBackground,
              borderRadius: 20,
              borderCurve: 'continuous',
              padding: 24,
              alignItems: 'center',
              gap: 16,
            }}
          >
            <Image
              source={{ uri: pokemon.sprites.other['official-artwork'].front_default }}
              style={{ width: 200, height: 200 }}
              contentFit="contain"
            />

            <View style={{ alignItems: 'center', gap: 8 }}>
              <Text
                style={{
                  fontSize: 18,
                  color: AC.secondaryLabel,
                  fontWeight: '600',
                }}
              >
                #{paddedId}
              </Text>
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: 'bold',
                  color: AC.label,
                  textTransform: 'capitalize',
                }}
              >
                {pokemon.name}
              </Text>
            </View>

            {/* Types */}
            <View style={{ flexDirection: 'row', gap: 12 }}>
              {pokemon.types.map((type, index) => (
                <View
                  key={index}
                  style={{
                    backgroundColor: typeColors[type.type.name] || AC.systemGray,
                    paddingHorizontal: 20,
                    paddingVertical: 8,
                    borderRadius: 20,
                    borderCurve: 'continuous',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      color: 'white',
                      fontWeight: 'bold',
                      textTransform: 'capitalize',
                    }}
                  >
                    {type.type.name}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Physical Stats */}
          <View
            style={{
              backgroundColor: AC.secondarySystemBackground,
              borderRadius: 16,
              borderCurve: 'continuous',
              padding: 20,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: AC.label,
                marginBottom: 16,
              }}
            >
              Physical Stats
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                gap: 20,
              }}
            >
              <View style={{ alignItems: 'center' }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                    color: AC.label,
                  }}
                >
                  {pokemon.height / 10}m
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    color: AC.secondaryLabel,
                  }}
                >
                  Height
                </Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                    color: AC.label,
                  }}
                >
                  {pokemon.weight / 10}kg
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    color: AC.secondaryLabel,
                  }}
                >
                  Weight
                </Text>
              </View>
            </View>
          </View>

          {/* Base Stats */}
          <View
            style={{
              backgroundColor: AC.secondarySystemBackground,
              borderRadius: 16,
              borderCurve: 'continuous',
              padding: 20,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: AC.label,
                marginBottom: 16,
              }}
            >
              Base Stats
            </Text>
            <View style={{ gap: 12 }}>
              {pokemon.stats.map((stat, index) => {
                const statName = stat.stat.name
                  .replace('-', ' ')
                  .replace(/\b\w/g, l => l.toUpperCase());
                const percentage = Math.min((stat.base_stat / 200) * 100, 100);

                return (
                  <View key={index} style={{ gap: 4 }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 16,
                          color: AC.label,
                          fontWeight: '500',
                        }}
                      >
                        {statName}
                      </Text>
                      <Text
                        style={{
                          fontSize: 16,
                          color: AC.label,
                          fontWeight: 'bold',
                          fontVariant: 'tabular-nums',
                        }}
                      >
                        {stat.base_stat}
                      </Text>
                    </View>
                    <View
                      style={{
                        height: 8,
                        backgroundColor: AC.tertiarySystemBackground,
                        borderRadius: 4,
                        borderCurve: 'continuous',
                        overflow: 'hidden',
                      }}
                    >
                      <View
                        style={{
                          height: '100%',
                          width: `${percentage}%`,
                          backgroundColor: AC.systemBlue,
                          borderRadius: 4,
                          borderCurve: 'continuous',
                        }}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        </View>
      </ScrollView>
    </>
  );
}