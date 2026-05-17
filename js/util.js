// js/utils.js

/**
 * Safely convert a value to a lowercase string
 */
export function toLower(value) {
  return value == null ? "" : String(value).toLowerCase();
}

/**
 * Compare two values for sorting
 * Handles numbers, strings, and nulls
 */
export function compareValues(a, b, direction = "asc") {
  // Missing values always last
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;

  // Numbers
  if (typeof a === "number" && typeof b === "number") {
    return direction === "asc" ? a - b : b - a;
  }

  // Strings
  const strA = toLower(a);
  const strB = toLower(b);

  if (strA < strB) return direction === "asc" ? -1 : 1;
  if (strA > strB) return direction === "asc" ? 1 : -1;

  return 0;
}

/**
 * Simple debounce helper (useful for search performance)
 */
export function debounce(fn, delay = 300) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}