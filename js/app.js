/* ============================================================
   Mustapha · Marrakech & Sahara Tours — app logic
   Flow: browse / filter → open detail → booking form →
   WhatsApp opens with a pre-filled booking request.
   ============================================================ */

(function () {
  "use strict";

  const cardsEl = document.getElementById("cards");
  const filtersEl = document.getElementById("filters");
  const detailEl = document.getElementById("detail");
  const detailBody = document.getElementById("detailBody");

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
      const card = document.createElement("button");
      card.type = "button";
      card.className = "card";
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
        "<span>📍 Marrakech</span>" +
        "</div>" +
        '<p class="card-meta" style="display:block">' + escapeHtml(s.short) + "</p>" +
        '<span class="card-cta">View details &amp; request booking →</span>' +
        "</div>";
      card.addEventListener("click", function () { openDetail(s.id); });
      cardsEl.appendChild(card);
    });
  }

  function categoryLabel(id) {
    const cat = CATEGORIES.find(function (c) { return c.id === id; });
    return cat ? cat.label : id;
  }

  /* ---------- Detail view ---------- */

  function openDetail(id) {
    const s = SERVICES.find(function (x) { return x.id === id; });
    if (!s) return;

    detailBody.innerHTML =
      '<div class="detail-hero">' +
      '<img src="' + s.image + '" alt="' + escapeHtml(s.title) + '" />' +
      '<span class="detail-hero-tag">' + categoryLabel(s.category) + "</span>" +
      "</div>" +
      '<h2 class="detail-title">' + escapeHtml(s.title) + "</h2>" +
      '<div class="detail-meta">' +
      "<span>⏱ " + escapeHtml(s.duration) + "</span>" +
      "<span>🕐 " + escapeHtml(s.departure) + "</span>" +
      "<span>📍 Departure from Marrakech</span>" +
      "</div>" +
      '<p class="detail-desc">' + escapeHtml(s.description) + "</p>" +

      (s.highlights && s.highlights.length
        ? '<div class="detail-section"><h3>Highlights</h3><ul class="includes">' +
          s.highlights.map(function (h) { return "<li>" + escapeHtml(h) + "</li>"; }).join("") +
          "</ul></div>"
        : "") +

      (s.itinerary && s.itinerary.length
        ? '<div class="detail-section"><h3>Itinerary</h3><ul class="itinerary">' +
          s.itinerary.map(function (step) {
            return '<li><span class="t">' + escapeHtml(step.time) + "</span><span>" + escapeHtml(step.text) + "</span></li>";
          }).join("") +
          "</ul></div>"
        : "") +

      (s.includes && s.includes.length
        ? '<div class="detail-section"><h3>What&rsquo;s included</h3><ul class="includes">' +
          s.includes.map(function (i) { return "<li>" + escapeHtml(i) + "</li>"; }).join("") +
          "</ul></div>"
        : "") +

      (s.excludes && s.excludes.length
        ? '<div class="detail-section"><h3>Not included</h3><ul class="excludes">' +
          s.excludes.map(function (i) { return "<li>" + escapeHtml(i) + "</li>"; }).join("") +
          "</ul></div>"
        : "") +

      (!(s.includes && s.includes.length) && !(s.excludes && s.excludes.length)
        ? '<div class="detail-note">💬 The catalogue does not list included items for this experience — ' +
          "Mustapha will gladly confirm exactly what is included when you send your request.</div>"
        : "") +

      '<div class="detail-note">💡 This is a <strong>booking request</strong>, not a payment. ' +
      "Mustapha will confirm availability and the price directly with you on WhatsApp.</div>" +

      buildBookingForm(s);

    detailEl.classList.add("open");
    detailEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    bindBookingForm(s);
    detailEl.querySelector(".detail-panel").scrollTop = 0;
  }

  function closeDetail() {
    detailEl.classList.remove("open");
    detailEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  detailEl.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close")) closeDetail();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && detailEl.classList.contains("open")) closeDetail();
  });

  /* ---------- Booking form ---------- */

  function buildBookingForm(s) {
    const today = new Date().toISOString().split("T")[0];
    return (
      '<div class="booking" id="booking">' +
      "<h3>Request a booking</h3>" +
      '<p class="booking-sub">Fill in your details — WhatsApp will open with your request already written for you.</p>' +
      '<form id="bookingForm" novalidate>' +

      '<div class="field"><label>Tour</label>' +
      '<input type="text" value="' + escapeHtml(s.title) + '" disabled /></div>' +

      '<div class="field-row">' +
      '<div class="field" data-field="date"><label>Desired date <span class="req">*</span></label>' +
      '<input type="date" id="fDate" min="' + today + '" required />' +
      '<p class="field-error">Please choose a date.</p></div>' +
      '<div class="field" data-field="size"><label>Group size <span class="req">*</span></label>' +
      '<select id="fSize" required>' +
      '<option value="">Select…</option>' +
      '<option value="1 person">1 person</option>' +
      '<option value="2 people">2 people</option>' +
      '<option value="3 people">3 people</option>' +
      '<option value="4 people">4 people</option>' +
      '<option value="5 people">5 people</option>' +
      '<option value="6+ people">6+ people</option>' +
      "</select>" +
      '<p class="field-error">Please select a group size.</p></div>' +
      "</div>" +

      '<div class="field" data-field="name"><label>Full name <span class="req">*</span></label>' +
      '<input type="text" id="fName" placeholder="Your name" required />' +
      '<p class="field-error">Please enter your name.</p></div>' +

      '<div class="field" data-field="contact"><label>Your WhatsApp number <span class="req">*</span></label>' +
      '<input type="tel" id="fContact" placeholder="+33 6 12 34 56 78" required />' +
      '<p class="field-error">Please enter a phone or WhatsApp number.</p></div>' +

      '<div class="field"><label>Email (optional)</label>' +
      '<input type="email" id="fEmail" placeholder="you@example.com" /></div>' +

      '<div class="field"><label>Pickup location / hotel</label>' +
      '<input type="text" id="fPickup" placeholder="Hotel or riad name in Marrakech" /></div>' +

      '<div class="field"><label>Notes for Mustapha</label>' +
      '<textarea id="fNotes" rows="3" placeholder="Dietary needs, children, preferred start time, anything else…"></textarea></div>' +

      '<p class="booking-disclaimer">You are sending a <strong>booking request</strong>. No payment is taken on this website — ' +
      "Mustapha will reply on WhatsApp to confirm availability and the price.</p>" +

      '<button type="submit" class="btn btn-wa btn-block">' +
      "Send booking request on WhatsApp</button>" +
      "</form></div>"
    );
  }

  function bindBookingForm(s) {
    const form = document.getElementById("bookingForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const fields = [
        { el: document.getElementById("fDate"), wrap: '[data-field="date"]' },
        { el: document.getElementById("fSize"), wrap: '[data-field="size"]' },
        { el: document.getElementById("fName"), wrap: '[data-field="name"]' },
        { el: document.getElementById("fContact"), wrap: '[data-field="contact"]' }
      ];
      let valid = true;
      fields.forEach(function (f) {
        const wrap = form.querySelector(f.wrap);
        const ok = f.el && f.el.value.trim() !== "";
        wrap.classList.toggle("invalid", !ok);
        if (!ok) valid = false;
      });
      if (!valid) return;

      const msg =
        "Hello Mustapha! I would like to request a booking.\n" +
        "--------------------------------------\n" +
        "Tour: " + s.title + "\n" +
        "Desired date: " + formatDate(document.getElementById("fDate").value) + "\n" +
        "Group size: " + document.getElementById("fSize").value + "\n" +
        "Name: " + document.getElementById("fName").value.trim() + "\n" +
        "Phone / WhatsApp: " + document.getElementById("fContact").value.trim() + "\n" +
        "Email: " + (document.getElementById("fEmail").value.trim() || "—") + "\n" +
        "Pickup location: " + (document.getElementById("fPickup").value.trim() || "To be discussed") + "\n" +
        "Notes: " + (document.getElementById("fNotes").value.trim() || "—") + "\n" +
        "--------------------------------------\n" +
        "Please confirm availability and price. Thank you!";

      const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
      window.open(url, "_blank", "noopener");
    });
  }

  function formatDate(iso) {
    if (!iso) return "—";
    const d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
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
