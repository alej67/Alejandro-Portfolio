// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn?.addEventListener("click", () => {
  const expanded = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!expanded));
  mobileMenu.hidden = expanded;
});

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Project filtering + search
const pills = Array.from(document.querySelectorAll(".pill"));
const cards = Array.from(document.querySelectorAll(".card"));
const searchInput = document.getElementById("searchInput");

let activeFilter = "all";

function normalize(s) {
  return (s || "").toLowerCase().trim();
}

function applyFilters() {
  const q = normalize(searchInput?.value);
  cards.forEach((card) => {
    const tags = normalize(card.getAttribute("data-tags"));
    const title = normalize(card.getAttribute("data-title"));
    const matchesFilter = activeFilter === "all" ? true : tags.includes(activeFilter);
    const matchesSearch = !q ? true : (title.includes(q) || tags.includes(q));
    card.style.display = (matchesFilter && matchesSearch) ? "" : "none";
  });
}

pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    pills.forEach(p => p.classList.remove("is-active"));
    pill.classList.add("is-active");
    activeFilter = pill.getAttribute("data-filter");
    applyFilters();
  });
});

searchInput?.addEventListener("input", applyFilters);
applyFilters();
