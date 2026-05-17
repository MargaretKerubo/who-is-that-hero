import {
  fetchSuperheroData,
  getNormalizedHeroes,
  isDataReady,
} from "./js/fetchData.js";
import { renderTable } from "./js/renderTable.js";

const appState = {
  heroes: [],
  filteredHeroes: [],
  currentPage: 1,
  pageSize: 20,
  sortConfig: { key: "name", direction: "asc" },
  searchTerm: "",
};

const init = async () => {
  try {
    await fetchSuperheroData();
    if (!isDataReady()) throw new Error("Data failed to load");
    appState.heroes = getNormalizedHeroes();
    appState.filteredHeroes = [...appState.heroes];
    renderTable(appState);
    setupEventListeners();
  } catch (error) {
    console.error("Initialization failed:", error);
    displayError("Failed to load superhero data. Please refresh the page.");
  }
};

const displayError = (message) => {
  const container = document.getElementById("table-container");
  if (container) {
    container.innerHTML = `
      <div class="error-message">
        <h3>Data Load Error</h3>
        <p>${message}</p>
        <button onclick="window.location.reload()">Retry</button>
      </div>
    `;
  }
};

const setupEventListeners = () => {
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      appState.searchTerm = e.target.value.toLowerCase();
      appState.currentPage = 1;
      filterAndRender();
    });
  }
  const pageSizeSelect = document.getElementById("page-size");
  if (pageSizeSelect) {
    pageSizeSelect.addEventListener("change", (e) => {
      appState.pageSize =
        e.target.value === "all"
          ? appState.filteredHeroes.length
          : parseInt(e.target.value, 10);
      appState.currentPage = 1;
      renderTable(appState);
    });
  }
};

const filterAndRender = () => {
  if (!appState.searchTerm) {
    appState.filteredHeroes = [...appState.heroes];
  } else {
    appState.filteredHeroes = appState.heroes.filter((hero) =>
      hero.name.toLowerCase().includes(appState.searchTerm),
    );
  }
  appState.currentPage = 1;
  renderTable(appState);
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
