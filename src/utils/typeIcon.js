const typeIcons = {
  bug: "png",
  dark: "svg",
  dragon: "png",
  electric: "svg",
  fairy: "svg",
  fighting: "svg",
  fire: "png",
  fliying: "png",
  ghost: "png",
  grass: "png",
  ground: "svg",
  ice: "svg",
  normal: "svg",
  poison: "svg",
  psychic: "svg",
  rock: "svg",
  steel: "svg",
  water: "svg",
};

export function getTypeIcon(type) {
  const ext = typeIcons[type] || "png";
  return `/images/types/${type}.${ext}`;
}
