import { useEffect, useState } from "react";
import {
  fetchGen1Species,
  fetchPokemonByNameOrUrl,
} from "../services/pokemonService";

const BATCH_SIZE = 10;

export default function useInfinitePokemon() {
  const [species, setSpecies] = useState([]);
  const [visible, setVisible] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [detailsCache, setDetailsCache] = useState({});

  useEffect(() => {
    (async () => {
      const s = await fetchGen1Species();

      setSpecies(s);
      setVisible(s.slice(0, BATCH_SIZE));
      setPage(1);
    })();
  }, []);

  const loadMore = async () => {
    if (loading) return;
    if (visible.length >= species.length) return;
    setLoading(true);

    const start = page * BATCH_SIZE;
    const next = species.slice(start, start + BATCH_SIZE);

    setVisible((v) => [...v, ...next]);
    setPage((p) => p + 1);
    setLoading(false);
  };

  const fetchDetails = async (name) => {
    if (!name) throw new Error("no name");

    if (detailsCache[name]) return detailsCache[name];

    const data = await fetchPokemonByNameOrUrl(name);
    setDetailsCache((c) => ({ ...c, [name]: data }));
    return data;
  };

  return { species, visible, loadMore, loading, fetchDetails, detailsCache };
}
