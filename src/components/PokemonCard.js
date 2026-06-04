import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const CORES_TIPOS = {
  fire: '#FF6B35', water: '#4A90D9', grass: '#5DB85D',
  electric: '#F7D02C', psychic: '#F95587', ice: '#96D9D6',
  dragon: '#6F35FC', dark: '#705746', fairy: '#D685AD',
  normal: '#A8A878', fighting: '#C22E28', flying: '#A98FF3',
  poison: '#A33EA1', ground: '#E2BF65', rock: '#B6A136',
  bug: '#A6B91A', ghost: '#735797', steel: '#B7B7CE',
};

function formatarNumero(id) {
  return '#' + String(id).padStart(3, '0');
}

function capitalizar(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function PokemonCard({ pokemon }) {
  const corPrincipal = CORES_TIPOS[pokemon.tipos[0]] || '#68A090';

  return (
    <View style={[estilos.card, { backgroundColor: corPrincipal }]}>
      <View style={estilos.infoContainer}>
        <Text style={estilos.numero}>{formatarNumero(pokemon.id)}</Text>
        <Text style={estilos.nome}>{capitalizar(pokemon.nome)}</Text>
        <View style={estilos.tiposContainer}>
          {pokemon.tipos.map((tipo) => (
            <View key={tipo} style={estilos.tipoBadge}>
              <Text style={estilos.tipoTexto}>{capitalizar(tipo)}</Text>
            </View>
          ))}
        </View>
      </View>
      <Image
        source={{ uri: pokemon.imagem }}
        style={estilos.imagem}
        resizeMode="contain"
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    minHeight: 110,
  },
  infoContainer: { flex: 1, justifyContent: 'center' },
  numero: { color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: '600', marginBottom: 2 },
  nome: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  tiposContainer: { flexDirection: 'row', gap: 6 },
  tipoBadge: { backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  tipoTexto: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  imagem: { width: 100, height: 100 },
});

export default PokemonCard;