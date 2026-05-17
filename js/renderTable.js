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

/**
 * Create table header
 */
function createTableHead() {
  const thead = document.createElement("thead");
  const row = document.createElement("tr");

  const columns = [
    { key: "icon", label: "Icon" },
    { key: "name", label: "Name" },
    { key: "fullName", label: "Full Name" },
    { key: "intelligence", label: "Intelligence" },
    { key: "strength", label: "Strength" },
    { key: "speed", label: "Speed" },
    { key: "durability", label: "Durability" },
    { key: "power", label: "Power" },
    { key: "combat", label: "Combat" },
    { key: "race", label: "Race" },
    { key: "gender", label: "Gender" },
    { key: "height", label: "Height" },
    { key: "weight", label: "Weight" },
    { key: "placeOfBirth", label: "Place of Birth" },
    { key: "alignment", label: "Alignment" },
  ];

  columns.forEach((column) => {
    const th = document.createElement("th");
    th.textContent = column.label;
    th.dataset.key = column.key; // used later for sorting
    row.appendChild(th);
  });

  thead.appendChild(row);
  return thead;
}

/**
 * Create table body
 */
function createTableBody(heroes) {
  const tbody = document.createElement("tbody");

  heroes.forEach((hero) => {
    const row = document.createElement("tr");

    row.appendChild(createIconCell(hero.icon));
    row.appendChild(createTextCell(hero.name));
    row.appendChild(createTextCell(hero.fullName));
    row.appendChild(createStatCell(hero.intelligence));
    row.appendChild(createStatCell(hero.strength));
    row.appendChild(createStatCell(hero.speed));
    row.appendChild(createStatCell(hero.durability));
    row.appendChild(createStatCell(hero.power));
    row.appendChild(createStatCell(hero.combat));
    row.appendChild(createTextCell(hero.race));
    row.appendChild(createTextCell(hero.gender));
    row.appendChild(createNumberCell(hero.height, "cm"));
    row.appendChild(createNumberCell(hero.weight, "kg"));
    row.appendChild(createTextCell(hero.placeOfBirth));
    row.appendChild(createTextCell(hero.alignment));

    tbody.appendChild(row);
  });

  return tbody;
}

function createIconCell(src) {
  const td = document.createElement("td");

  if (src) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Hero icon";
    img.loading = "lazy";
    img.classList.add("hero-icon");
    td.appendChild(img);
  }

  return td;
}

function createTextCell(text) {
  const td = document.createElement("td");
  td.textContent = text || "—";
  return td;
}

function createStatCell(value) {
  const td = document.createElement("td");
  td.textContent = value ?? "—";
  return td;
}

function createNumberCell(value, unit) {
  const td = document.createElement("td");
  td.textContent = value ? `${value} ${unit}` : "—";
  return td;
}
