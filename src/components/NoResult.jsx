export default function NoResults({ query, type }) {
  const title = "Pokémon tidak ditemukan";
  const desc = query
    ? `Tidak ada Pokémon yang cocok dengan "${query}".`
    : type
    ? `Tidak ada Pokémon dengan tipe "${type}".`
    : "Tidak ada data Pokémon untuk tampilan ini.";

  return (
    <div className="flex flex-col items-center justify-center py-16">
      <img
        src="/images/pokeball.png"
        alt="pokeball"
        className="w-20 h-20 mb-4 animate-pulse"
      />
      <h3 className="text-lg font-semibold text-white/90">{title}</h3>
      <p className="mt-2 text-sm text-gray-400 text-center max-w-xs">{desc}</p>
    </div>
  );
}
