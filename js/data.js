/* ============================================================
   Service data — PLACEHOLDER VERSION
   ------------------------------------------------------------
   IMPORTANT: Mustapha's service catalogue PDF has not been
   added yet. Every text marked with [ ... ] below is a
   placeholder that must be replaced with the real content
   from the catalogue: service names, itineraries, timings,
   included / excluded items.
   No prices are shown anywhere — by design.
   ============================================================ */

const WHATSAPP_NUMBER = "212699943935"; // Mustapha, international format (no "+")

const SERVICES = [
  {
    id: "medina-walking",
    category: "day",
    title: "[Service 1 — name from catalogue]",
    short: "[One-line summary from catalogue]",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/e59c6a765181.jpg",
    duration: "[Duration from catalogue]",
    departure: "[Departure time/place from catalogue]",
    description:
      "[Description from the catalogue — replace this paragraph with the official introduction of this service.]",
    itinerary: [
      { time: "[Time]", text: "[Itinerary step from catalogue]" },
      { time: "[Time]", text: "[Itinerary step from catalogue]" },
      { time: "[Time]", text: "[Itinerary step from catalogue]" }
    ],
    includes: ["[Included item from catalogue]", "[Included item from catalogue]"],
    excludes: ["[Excluded item from catalogue]", "[Excluded item from catalogue]"]
  },
  {
    id: "atlas-valley",
    category: "day",
    title: "[Service 2 — name from catalogue]",
    short: "[One-line summary from catalogue]",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/9bb127634db5.jpg",
    duration: "[Duration from catalogue]",
    departure: "[Departure time/place from catalogue]",
    description:
      "[Description from the catalogue — replace this paragraph with the official introduction of this service.]",
    itinerary: [
      { time: "[Time]", text: "[Itinerary step from catalogue]" },
      { time: "[Time]", text: "[Itinerary step from catalogue]" },
      { time: "[Time]", text: "[Itinerary step from catalogue]" }
    ],
    includes: ["[Included item from catalogue]", "[Included item from catalogue]"],
    excludes: ["[Excluded item from catalogue]", "[Excluded item from catalogue]"]
  },
  {
    id: "kasbah-route",
    category: "day",
    title: "[Service 3 — name from catalogue]",
    short: "[One-line summary from catalogue]",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/bc7371b7503c.jpg",
    duration: "[Duration from catalogue]",
    departure: "[Departure time/place from catalogue]",
    description:
      "[Description from the catalogue — replace this paragraph with the official introduction of this service.]",
    itinerary: [
      { time: "[Time]", text: "[Itinerary step from catalogue]" },
      { time: "[Time]", text: "[Itinerary step from catalogue]" },
      { time: "[Time]", text: "[Itinerary step from catalogue]" }
    ],
    includes: ["[Included item from catalogue]", "[Included item from catalogue]"],
    excludes: ["[Excluded item from catalogue]", "[Excluded item from catalogue]"]
  },
  {
    id: "agafay-sunset",
    category: "day",
    title: "[Service 4 — name from catalogue]",
    short: "[One-line summary from catalogue]",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/cf45b50bb7c6.jpg",
    duration: "[Duration from catalogue]",
    departure: "[Departure time/place from catalogue]",
    description:
      "[Description from the catalogue — replace this paragraph with the official introduction of this service.]",
    itinerary: [
      { time: "[Time]", text: "[Itinerary step from catalogue]" },
      { time: "[Time]", text: "[Itinerary step from catalogue]" },
      { time: "[Time]", text: "[Itinerary step from catalogue]" }
    ],
    includes: ["[Included item from catalogue]", "[Included item from catalogue]"],
    excludes: ["[Excluded item from catalogue]", "[Excluded item from catalogue]"]
  },
  {
    id: "merzouga-2day",
    category: "multi",
    title: "[Service 5 — multi-day Sahara itinerary from catalogue]",
    short: "[One-line summary from catalogue]",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/d3a75607d42b.jpeg",
    duration: "[Number of days from catalogue]",
    departure: "[Departure time/place from catalogue]",
    description:
      "[Description from the catalogue — replace this paragraph with the official introduction of this service.]",
    itinerary: [
      { time: "[Day 1]", text: "[Itinerary step from catalogue]" },
      { time: "[Day 2]", text: "[Itinerary step from catalogue]" },
      { time: "[Day 3]", text: "[Itinerary step from catalogue]" }
    ],
    includes: ["[Included item from catalogue]", "[Included item from catalogue]"],
    excludes: ["[Excluded item from catalogue]", "[Excluded item from catalogue]"]
  },
  {
    id: "sahara-expedition",
    category: "multi",
    title: "[Service 6 — multi-day Sahara itinerary from catalogue]",
    short: "[One-line summary from catalogue]",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/613590d88a60.jpg",
    duration: "[Number of days from catalogue]",
    departure: "[Departure time/place from catalogue]",
    description:
      "[Description from the catalogue — replace this paragraph with the official introduction of this service.]",
    itinerary: [
      { time: "[Day 1]", text: "[Itinerary step from catalogue]" },
      { time: "[Day 2]", text: "[Itinerary step from catalogue]" },
      { time: "[Day 3]", text: "[Itinerary step from catalogue]" }
    ],
    includes: ["[Included item from catalogue]", "[Included item from catalogue]"],
    excludes: ["[Excluded item from catalogue]", "[Excluded item from catalogue]"]
  }
];

const CATEGORIES = [
  { id: "all", label: "All experiences" },
  { id: "day", label: "Day trips" },
  { id: "multi", label: "Multi-day Sahara" }
];
