// js/sort.js

let currentSort = {
  key: "name",
  direction: "asc",
};

//Attach sorting behavior to table headers
 
export function enableSorting(table, onSortChange) {
  const headers = table.querySelectorAll("th");

  headers.forEach((header) => {
    header.addEventListener("click", () => {
      const key = header.dataset.key;
      if (!key) return;

      updateSortState(key);
      updateSortIndicators(headers, header);
      onSortChange({ ...currentSort });
    });
  });
}

/**
 * Update sort key and direction
 */
function updateSortState(key) {
  if (currentSort.key === key) {
    currentSort.direction =
      currentSort.direction === "asc" ? "desc" : "asc";
  } else {
    currentSort.key = key;
    currentSort.direction = "asc";
  }
}

/**
 * Sort heroes based on current state
 */
export function sortHeroes(heroes, { key, direction }) {
  const sorted = [...heroes];

  sorted.sort((a, b) => {
    const valueA = a[key];
    const valueB = b[key];

    // Missing values always last
    if (valueA == null) return 1;
    if (valueB == null) return -1;

    // Numbers
    if (typeof valueA === "number" && typeof valueB === "number") {
      return direction === "asc"
        ? valueA - valueB
        : valueB - valueA;
    }

    // Strings
    const strA = String(valueA).toLowerCase();
    const strB = String(valueB).toLowerCase();

    if (strA < strB) return direction === "asc" ? -1 : 1;
    if (strA > strB) return direction === "asc" ? 1 : -1;
    return 0;
  });

  return sorted;
}

/**
 * Update visual indicators on headers
 */
function updateSortIndicators(headers, activeHeader) {
  headers.forEach((header) => {
    header.classList.remove("sort-asc", "sort-desc");
  });

  activeHeader.classList.add(
    currentSort.direction === "asc" ? "sort-asc" : "sort-desc"
  );
}