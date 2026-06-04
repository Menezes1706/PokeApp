import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, ActivityIndicator,
  StyleSheet, SafeAreaView, TouchableOpacity, StatusBar,
} from 'react-native';
import { fetchPokemons } from '../services/pokeApi';
import PokemonCard from '../components/PokemonCard';

function HomeScreen() {
  const [pokemons, setPokemons] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [erro, setErro] = useState(null);
  const [offset, setOffset] = useState(0);
  const [temMais, setTemMais] = useState(true);
  const LIMITE = 20;

  useEffect(() => {
    carregarPokemons();
  }, []);

  async function carregarPokemons() {
    try {
      setCarregando(true);
      setErro(null);
      const dados = await fetchPokemons(LIMITE, 0);
      setPokemons(dados);
      setOffset(LIMITE);
      if (dados.length < LIMITE) setTemMais(false);
    } catch (error) {
      setErro('Não foi possível carregar os pokémons. Verifique sua conexão.');
    } finally {
      setCarregando(false);
    }
  }

  async function carregarMaisPokemons() {
    if (carregandoMais || !temMais) return;
    try {
      setCarregandoMais(true);
      const dados = await fetchPokemons(LIMITE, offset);
      setPokemons((lista) => [...lista, ...dados]);
      setOffset((o) => o + LIMITE);
      if (dados.length < LIMITE) setTemMais(false);
    } catch (error) {
      console.error(error);
    } finally {
      setCarregandoMais(false);
    }
  }

  if (carregando) {
    return (
      <View style={estilos.centralizador}>
        <ActivityIndicator size="large" color="#CC0000" />
        <Text style={estilos.textoCarregando}>Carregando Pokédex...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={estilos.centralizador}>
        <Text style={estilos.textoErro}>⚠️ {erro}</Text>
        <TouchableOpacity style={estilos.botaoTentar} onPress={carregarPokemons}>
          <Text style={estilos.botaoTentarTexto}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={estilos.container}>
      <StatusBar barStyle="light-content" backgroundColor="#CC0000" />
      <View style={estilos.cabecalho}>
        <Text style={estilos.titulo}>Pokédex</Text>
        <Text style={estilos.subtitulo}>{pokemons.length} pokémons carregados</Text>
      </View>
      <FlatList
        data={pokemons}
        renderItem={({ item }) => <PokemonCard pokemon={item} />}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={estilos.lista}
        onEndReached={carregarMaisPokemons}
        onEndReachedThreshold={0.2}
        ListFooterComponent={() =>
          carregandoMais ? (
            <View style={estilos.rodape}>
              <ActivityIndicator size="small" color="#CC0000" />
              <Text style={estilos.textoRodape}>Carregando mais...</Text>
            </View>
          ) : !temMais ? (
            <View style={estilos.rodape}>
              <Text style={estilos.textoRodape}>Você viu todos os pokémons! 🎉</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  cabecalho: { backgroundColor: '#CC0000', paddingHorizontal: 20, paddingVertical: 16, paddingTop: 20 },
  titulo: { color: '#FFFFFF', fontSize: 28, fontWeight: 'bold' },
  subtitulo: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 2 },
  lista: { paddingVertical: 12, paddingBottom: 24 },
  centralizador: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F5F5', padding: 24 },
  textoCarregando: { marginTop: 12, fontSize: 16, color: '#555' },
  textoErro: { fontSize: 16, color: '#555', textAlign: 'center', lineHeight: 24, marginBottom: 20 },
  botaoTentar: { backgroundColor: '#CC0000', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  botaoTentarTexto: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  rodape: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 16, gap: 8 },
  textoRodape: { color: '#888', fontSize: 14 },
});

export default HomeScreen;