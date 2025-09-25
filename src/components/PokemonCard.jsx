import { Link } from "react-router-dom";
import { getTypeIcon } from "../utils/typeIcon";

export default function PokemonCard({ id, name, image, types }) {
  return (
    <div className="relative">
      <Link
        to={`/pokemon/${id}`}
        className="glass-card-dark rounded-2xl shadow-lg p-4 hover:scale-105 transition-transform flex flex-col items-center"
      >
        <h2 className="font-bold uppercase tracking-wide mb-3">{name}</h2>

        <img
          src={image}
          alt={name}
          className="w-28 h-28 object-contain drop-shadow-lg"
        />

        <div className="flex justify-center gap-3 mt-4 flex-wrap">
          {types.map((type) => {
            const typeName = type.type.name.toLowerCase();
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
      </Link>
    </div>
  );
}
