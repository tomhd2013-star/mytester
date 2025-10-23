const featuredPackages = [
  {
    name: "ZenBoard",
    description: "A modern Control Center experience with depth and blur animations.",
    badge: "New"
  },
  {
    name: "Nimbus Icons",
    description: "A curated icon set that elevates your home screen aesthetics.",
    badge: "Featured"
  },
  {
    name: "FlexLight",
    description: "Fine-tune animations and UI dynamics for performance and style.",
    badge: "Popular"
  }
];

const changeLog = [
  {
    name: "BatteryDoctor",
    description: "Version 2.1 brings a new widget and better charge insights.",
    badge: "2h ago"
  },
  {
    name: "SpringFlow",
    description: "UI polish and bug fixes for the dock blur effects.",
    badge: "Yesterday"
  }
];

const sources = [
  { name: "Dynastic Repo", url: "https://repo.dynastic.co" },
  { name: "Packix", url: "https://repo.packix.com" },
  { name: "Chariz", url: "https://repo.chariz.com" }
];

const allPackages = [...featuredPackages, ...changeLog];

const statusTime = document.getElementById("status-time");
const featuredList = document.getElementById("featured-list");
const changesList = document.getElementById("changes-list");
const sourcesList = document.getElementById("sources-list");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("search-results");
const exploreBtn = document.getElementById("exploreBtn");

function renderPackages(list, container) {
  const template = document.getElementById("package-template");
  container.innerHTML = "";

  list.forEach((pkg) => {
    const node = template.content.cloneNode(true);
    node.querySelector(".package-name").textContent = pkg.name;
    node.querySelector(".package-desc").textContent = pkg.description;
    node.querySelector(".package-badge").textContent = pkg.badge;
    container.appendChild(node);
  });
}

function renderSources() {
  sourcesList.innerHTML = sources
    .map(
      (source) => `
      <li>
        <h4>${source.name}</h4>
        <p>${source.url}</p>
      </li>
    `
    )
    .join("");
}

function updateTime() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  statusTime.textContent = `${hours}:${minutes}`;
}

function setupTabs() {
  const tabs = document.querySelectorAll(".tab");
  const segments = document.querySelectorAll(".segment");
  const panels = document.querySelectorAll(".content-panel");

  function activate(target) {
    panels.forEach((panel) => {
      const isActive = panel.id === target;
      panel.classList.toggle("active", isActive);
      panel.setAttribute("aria-hidden", (!isActive).toString());
    });

    [...tabs, ...segments].forEach((control) => {
      const isActive = control.dataset.target === target;
      control.classList.toggle("active", isActive);
      control.setAttribute("aria-selected", isActive.toString());
    });
  }

  tabs.forEach((tab) =>
    tab.addEventListener("click", () => activate(tab.dataset.target))
  );

  segments.forEach((segment) =>
    segment.addEventListener("click", () => activate(segment.dataset.target))
  );

  exploreBtn.addEventListener("click", () => activate("featured"));
}

function setupSearch() {
  searchInput.addEventListener("input", (event) => {
    const query = event.target.value.toLowerCase();

    if (!query) {
      searchResults.innerHTML =
        '<li class="empty-state">Start typing to explore demo packages.</li>';
      return;
    }

    const matches = allPackages.filter((pkg) =>
      `${pkg.name} ${pkg.description}`.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      searchResults.innerHTML =
        '<li class="empty-state">No matches in this demo. Try a different keyword.</li>';
      return;
    }

    renderPackages(matches, searchResults);
  });

  searchResults.innerHTML =
    '<li class="empty-state">Start typing to explore demo packages.</li>';
}

renderPackages(featuredPackages, featuredList);
renderPackages(changeLog, changesList);
renderSources();
setupTabs();
setupSearch();
updateTime();
setInterval(updateTime, 60_000);
