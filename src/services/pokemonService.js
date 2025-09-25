import api from "../api/apiClient";

export async function fetchGen1Species() {
  const res = await api.get("/generation/1");
  const pokemonSpecies = res.data.pokemon_species;

  pokemonSpecies.sort((a, b) => {
    const extractId = (url) => parseInt(url.split("/").filter(Boolean).pop());
    return extractId(a.url) - extractId(b.url);
  });

  return pokemonSpecies;
}

export async function fetchPokemonByNameOrUrl(
  nameOrUrl
){
  if (nameOrUrl.startsWith("http")) {
    const parts = nameOrUrl.split("/");
    const id = parts.filter(Boolean).pop();
    return (await api.get(`/pokemon/${id}`)).data;
  }
  return (await api.get(`/pokemon/${nameOrUrl.toLowerCase()}`)).data;
}

export async function fetchTypeList(){
  const res = await api.get("/type");
  return res.data.results;
}

export async function fetchTypeDetail(typeName) {
  const res = await api.get(`/type/${typeName}`);
  return res.data;
}

export async function fetchPokemonSpecies(speciesUrl) {
  const res = await api.get(
    speciesUrl.replace("https://pokeapi.co/api/v2", "")
  );
  return res.data;
}

export async function fetchEvolutionChain(url) {
  const res = await api.get(url.replace("https://pokeapi.co/api/v2", ""));
  return res.data;
}
