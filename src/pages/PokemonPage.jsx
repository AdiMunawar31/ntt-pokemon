import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Loading from "../components/Loading";
import NoResults from "../components/NoResult";
import PokemonCard from "../components/PokemonCard";
import {
  fetchGen1Species,
  fetchPokemonByNameOrUrl,
  fetchTypeList,
} from "../services/pokemonService";

export default function PokemonListPage() {
  const [pokemons, setPokemons] = useState([]);
  const [displayed, setDisplayed] = useState([]);
  const [offset, setOffset] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [types, setTypes] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const filterType = searchParams.get("filter");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const species = await fetchGen1Species();
        const BATCH = 20;
        const details = [];
        for (let i = 0; i < species.length; i += BATCH) {
          const batch = species.slice(i, i + BATCH);
          const res = await Promise.all(
            batch.map((s) => fetchPokemonByNameOrUrl(s.name).catch(() => null))
          );
          details.push(...res.filter(Boolean));
        }
        if (cancelled) return;
        setPokemons(details);

        setDisplayed(details.slice(0, 10));
        setOffset(10);
      } catch (err) {
        console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchTypeList();
        setTypes(res);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  function loadMore() {
    const next = Math.min(pokemons.length, offset + 10);
    setDisplayed(pokemons.slice(0, next));
    setOffset(next);
  }

  const filteredAll = useMemo(() => {
    const hasSearch = debouncedSearch.trim().length > 0;
    const hasFilter = !!filterType;

    if (!hasSearch && !hasFilter) return null;

    const query = debouncedSearch.trim().toLowerCase();

    return pokemons.filter((pokemon) => {
      const matchesSearch = query
        ? pokemon.name.toLowerCase().includes(query)
        : true;

      const matchesType = filterType
        ? pokemon.types.some((data) => data.type.name === filterType)
        : true;

      return matchesSearch && matchesType;
    });
  }, [pokemons, debouncedSearch, filterType]);

  const listToShow = filteredAll ?? displayed;

  if (loading) return <Loading />;

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 mb-8 items-center">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Pokémon..."
          className="flex-1 px-4 py-2 rounded-md bg-white/10 text-white backdrop-blur-md border border-white/20 focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <select
          value={filterType || ""}
          onChange={(e) =>
            setSearchParams(e.target.value ? { filter: e.target.value } : {})
          }
          className="px-4 py-2 rounded-md bg-white/10 text-white backdrop-blur-md border border-white/20 focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          <option value="">All Types</option>
          {types.map((type) => (
            <option key={type.name} value={type.name}>
              {type.name.charAt(0).toUpperCase() + type.name.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {filteredAll !== null && filteredAll.length === 0 ? (
        <NoResults query={debouncedSearch} type={filterType} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {listToShow.map((pokemon) => {
            const img =
              pokemon.sprites?.other?.["official-artwork"]?.front_default ||
              pokemon.sprites?.front_default ||
              "";
            return (
              <PokemonCard
                key={pokemon.id ?? pokemon.name}
                id={pokemon.id ?? pokemon.name}
                name={pokemon.name}
                image={img}
                types={pokemon.types}
              />
            );
          })}
        </div>
      )}

      {filteredAll === null && displayed.length < pokemons.length && (
        <div className="text-center mt-6">
          <button
            onClick={loadMore}
            className="glass-card px-6 py-2 rounded-xl text-white font-bold hover:scale-105"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
