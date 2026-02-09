import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import * as AC from '@bacons/apple-colors';
import { PokemonListItem, typeColors } from '@/utils/pokemon-api';

interface PokemonCardProps {
  pokemon: PokemonListItem & {
    types?: Array<{ type: { name: string } }>;
  };
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const paddedId = pokemon.id.toString().padStart(3, '0');
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;

  return (
    <Link href={`/pokemon/${pokemon.id}`} asChild>
      <Link.Trigger withAppleZoom>
        <Pressable
          style={{
            backgroundColor: AC.secondarySystemBackground,
            borderRadius: 16,
            borderCurve: 'continuous',
            padding: 16,
            gap: 12,
            alignItems: 'center',
            shadowColor: AC.label,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <View
            style={{
              backgroundColor: AC.tertiarySystemBackground,
              borderRadius: 12,
              borderCurve: 'continuous',
              width: 100,
              height: 100,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Image
              source={{ uri: imageUrl }}
              style={{ width: 80, height: 80 }}
              contentFit="contain"
            />
          </View>

          <View style={{ alignItems: 'center', gap: 4 }}>
            <Text
              style={{
                fontSize: 12,
                color: AC.secondaryLabel,
                fontWeight: '600',
              }}
            >
              #{paddedId}
            </Text>
            <Text
              style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: AC.label,
                textTransform: 'capitalize',
                textAlign: 'center',
              }}
            >
              {pokemon.name}
            </Text>

            {pokemon.types && (
              <View style={{ flexDirection: 'row', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
                {pokemon.types.map((type, index) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor: typeColors[type.type.name] || AC.systemGray,
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 8,
                      borderCurve: 'continuous',
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 12,
                        color: 'white',
                        fontWeight: '600',
                        textTransform: 'capitalize',
                      }}
                    >
                      {type.type.name}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </Pressable>
      </Link.Trigger>
      <Link.Preview />
    </Link>
  );
}