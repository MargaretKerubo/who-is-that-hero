export const filterHeroesByName = (heroes, searchTerm) => {
  if (!searchTerm || typeof searchTerm !== "string") return [...heroes];
  const term = searchTerm.toLowerCase().trim();
  if (!term) return [...heroes];
  return heroes.filter(
    (hero) => hero.name && hero.name.toLowerCase().includes(term),
  );
};
