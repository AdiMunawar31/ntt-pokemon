import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loading from "../components/Loading";
import NoResults from "../components/NoResult";
import StatsBar from "../components/StatsBar";
import {
  fetchPokemonByNameOrUrl,
  fetchTypeDetail,
} from "../services/pokemonService";
import { getTypeIcon } from "../utils/typeIcon";

export default function DetailPokemonPage() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [damageRelations, setDamageRelations] = useState(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const data = await fetchPokemonByNameOrUrl(id);
        setPokemon(data);

        if (data.types.length > 0) {
          const typeDetail = await fetchTypeDetail(data.types[0].type.name);
          setDamageRelations(typeDetail.damage_relations);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Loading />;
  if (!pokemon) return <NoResults />;

  return (
    <div className="p-6 text-white bg-transparent min-h-screen">
      <Link
        to={"/pokemon"}
        className="px-4 py-2 glass-card rounded-lg text-sm hover:scale-105"
      >
        Back
      </Link>

      <div className="flex justify-center items-center mb-6 mt-12 sm:mt-0">
        <div>
          <h1 className="text-3xl font-bold uppercase">{pokemon.name}</h1>
          <div className="flex justify-center gap-3 mt-4 flex-wrap">
            {pokemon.types.map((t) => {
              const typeName = t.type.name.toLowerCase();
              return (
                <div
                  key={typeName}
                  className="flex flex-col items-center text-xs font-semibold"
                >
                  <img
                    src={getTypeIcon(typeName)}
                    alt={typeName}
                    className="w-8 h-8 mb-1"
                  />
                  <span className="uppercase">{typeName}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <div className="relative w-60 h-60 flex items-center justify-center">
          <img
            src={
              pokemon.sprites.other?.["official-artwork"].front_default ||
              pokemon.sprites.front_default
            }
            alt={pokemon.name}
            className="w-52 h-52 object-contain drop-shadow-xl relative"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 mt-16">
        <div className="glass-card-dark rounded-xl p-4 shadow-md">
          <h2 className="text-xl font-semibold mb-4">Stats</h2>
          {pokemon.stats.map((s) => (
            <StatsBar
              key={s.stat.name}
              label={s.stat.name.toUpperCase()}
              value={s.base_stat}
            />
          ))}
        </div>

        {damageRelations && (
          <div className="glass-card-dark rounded-xl p-4 shadow-md space-y-3 text-sm">
            <h2 className="text-xl font-semibold mb-6">Type Matchups</h2>
            <p>
              <span className="font-bold text-green-400">Strengths:</span>{" "}
              {damageRelations.double_damage_to
                .map((data) => data.name)
                .join(", ")}
            </p>
            <p>
              <span className="font-bold text-red-400">Weakness:</span>{" "}
              {damageRelations.double_damage_from
                .map((data) => data.name)
                .join(", ")}
            </p>
            <p>
              <span className="font-bold text-yellow-400">Resistant:</span>{" "}
              {damageRelations.half_damage_from
                .map((data) => data.name)
                .join(", ")}
            </p>
            <p>
              <span className="font-bold text-blue-400">Vulnerable:</span>{" "}
              {damageRelations.half_damage_to
                .map((data) => data.name)
                .join(", ")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
