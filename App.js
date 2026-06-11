import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, TextInput, TouchableOpacity, 
  Image, ActivityIndicator, ScrollView, Keyboard 
} from 'react-native';

export default function App() {
  const [query, setQuery] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPokemon = async () => {
    if (!query) return;
    
    // Esconde o teclado do celular ao buscar
    Keyboard.dismiss(); 
    setLoading(true);
    setError('');
    setPokemon(null);

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase().trim()}`);
      if (!response.ok) {
        throw new Error('Pokémon não encontrado');
      }
      const data = await response.json();
      setPokemon(data);
    } catch (err) {
      setError('Pokémon não encontrado. Tente outro nome ou número.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pokédex Native</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* BARRA DE BUSCA */}
        <View style={styles.searchSection}>
          <TextInput
            style={styles.input}
            placeholder="Ex: pikachu ou 25"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={fetchPokemon}
          />
          <TouchableOpacity style={styles.button} onPress={fetchPokemon}>
            <Text style={styles.buttonText}>Buscar</Text>
          </TouchableOpacity>
        </View>

        {/* MENSAGENS DE LOADING E ERRO */}
        {loading && <ActivityIndicator size="large" color="#cc0000" style={styles.loading} />}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* CARD DO POKÉMON */}
        {pokemon && !loading && (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.pokeName}>{pokemon.name}</Text>
              <Text style={styles.pokeId}>
                #{String(pokemon.id).padStart(3, '0')}
              </Text>
            </View>

            <Image
              style={styles.image}
              source={{
                uri: pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default
              }}
            />

            {/* TIPOS */}
            <View style={styles.typesContainer}>
              {pokemon.types.map((t, index) => (
                <View key={index} style={styles.typeBadge}>
                  <Text style={styles.typeText}>{t.type.name}</Text>
                </View>
              ))}
            </View>

            {/* ATRIBUTOS */}
            <View style={styles.statsContainer}>
              {pokemon.stats.map((s, index) => (
                <View key={index} style={styles.statRow}>
                  <Text style={styles.statLabel}>{s.stat.name}</Text>
                  <Text style={styles.statValue}>{s.base_stat}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

// ── ESTILOS (Equivalente ao seu CSS) ──
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#cc0000',
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
    elevation: 5,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
  },
  searchSection: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    height: 50,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#cc0000',
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loading: {
    marginTop: 40,
  },
  errorText: {
    color: '#cc0000',
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  pokeName: {
    fontSize: 22,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  pokeId: {
    fontSize: 18,
    color: '#666',
    fontWeight: 'bold',
  },
  image: {
    width: 200,
    height: 200,
  },
  typesContainer: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 15,
  },
  typeBadge: {
    backgroundColor: '#666',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  typeText: {
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontSize: 12,
  },
  statsContainer: {
    width: '100%',
    borderTopWidth: 1,
    borderColor: '#eee',
    paddingTop: 15,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statLabel: {
    color: '#666',
    textTransform: 'capitalize',
  },
  statValue: {
    fontWeight: 'bold',
  }
});
