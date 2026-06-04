const BASE_URL = 'https://pokeapi.co/api/v2';

export async function fetchPokemons(limit = 20, offset = 0) {
  const url = `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`;
  const resposta = await fetch(url);

  if (!resposta.ok) {
    throw new Error(`Erro ao buscar pokémons: código ${resposta.status}`);
  }

  const dados = await resposta.json();

  const pokemonsComDetalhes = await Promise.all(
    dados.results.map((pokemon) => fetchDetalhesPokemon(pokemon.url))
  );

  return pokemonsComDetalhes;
}

async function fetchDetalhesPokemon(url) {
  const resposta = await fetch(url);

  if (!resposta.ok) {
    throw new Error(`Erro ao buscar detalhes do pokémon`);
  }

  const dados = await resposta.json();

  return {
    id: dados.id,
    nome: dados.name,
    imagem: dados.sprites.other['official-artwork'].front_default,
    tipos: dados.types.map((t) => t.type.name),
  };
}