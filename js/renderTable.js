/**
 * Create and render the superhero table
 * @param {HTMLElement} container - Parent element where the table will live
 * @param {Array} heroes - Array of normalized hero objects
 */
export function renderTable(container, heroes) {
  container.innerHTML = "";

  const table = document.createElement("table");
  table.classList.add("hero-table");

  table.appendChild(createTableHead());
  table.appendChild(createTableBody(heroes));

  container.appendChild(table);
}
