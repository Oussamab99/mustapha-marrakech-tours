/* ============================================================
   Mustapha · Marrakech & Sahara Tours — home page logic
   Flow: browse / filter → each card links to its own product
   page (tours/<id>.html) with photos, description and the
   WhatsApp booking form (js/tour-page.js).
   ============================================================ */

(function () {
  "use strict";

  const cardsEl = document.getElementById("cards");
  const filtersEl = document.getElementById("filters");

  let activeFilter = "all";

  /* ---------- Filtering ---------- */

  function renderFilters() {
    filtersEl.innerHTML = "";
    CATEGORIES.forEach(function (cat) {
      const chip = document.createElement("button");
      chip.className = "chip" + (cat.id === activeFilter ? " active" : "");
      chip.type = "button";
      chip.textContent = cat.label;
      chip.setAttribute("aria-pressed", cat.id === activeFilter ? "true" : "false");
      chip.addEventListener("click", function () {
        activeFilter = cat.id;
        renderFilters();
        renderCards();
      });
      filtersEl.appendChild(chip);
    });
  }

  function renderCards() {
    const list = SERVICES.filter(function (s) {
      return activeFilter === "all" || s.category === activeFilter;
    });
    cardsEl.innerHTML = "";
    list.forEach(function (s) {
      const card = document.createElement("a");
      card.className = "card";
      card.href = "tours/" + s.id + ".html";
      const catLabel = categoryLabel(s.category);
      card.innerHTML =
        '<div class="card-img-wrap">' +
        '<img class="card-img" src="' + s.image + '" alt="' + escapeHtml(s.title) + '" loading="lazy" />' +
        '<span class="card-tag">' + catLabel + "</span>" +
        "</div>" +
        '<div class="card-body">' +
        '<h3 class="card-title">' + escapeHtml(s.title) + "</h3>" +
        '<div class="card-meta">' +
        "<span>⏱ " + escapeHtml(s.duration) + "</span>" +
        "<span>📍 " + escapeHtml(s.location || "Marrakech") + "</span>" +
        "</div>" +
        '<p class="card-meta" style="display:block">' + escapeHtml(s.short) + "</p>" +
        '<span class="card-cta">View details &amp; request booking →</span>' +
        "</div>";
      cardsEl.appendChild(card);
    });
  }

  function categoryLabel(id) {
    const cat = CATEGORIES.find(function (c) { return c.id === id; });
    return cat ? cat.label : id;
  }

  /* ---------- Utils ---------- */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  /* ---------- Init ---------- */

  renderFilters();
  renderCards();
})();
