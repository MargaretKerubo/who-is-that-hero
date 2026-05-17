export const sortHeroes = (heroes, key, direction = "asc") => {
  if (!key || !heroes.length) return [...heroes];
  return [...heroes].sort((a, b) => {
    let valA = resolvePath(a, key);
    let valB = resolvePath(b, key);
    if (valA == null && valB == null) return 0;
    if (valA == null) return 1;
    if (valB == null) return -1;
    const isNumA = typeof valA === "number" || !isNaN(Number(valA));
    const isNumB = typeof valB === "number" || !isNaN(Number(valB));
    if (isNumA && isNumB) {
      const nA = Number(valA),
        nB = Number(valB);
      return direction === "asc" ? nA - nB : nB - nA;
    }
    const sA = String(valA).toLowerCase();
    const sB = String(valB).toLowerCase();
    return direction === "asc" ? sA.localeCompare(sB) : sB.localeCompare(sA);
  });
};

const resolvePath = (obj, path) =>
  path.split(".").reduce((acc, part) => acc?.[part] ?? null, obj);
