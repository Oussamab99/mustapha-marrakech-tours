/* ============================================================
   Service data — sourced from Mustapha's service catalogue
   ------------------------------------------------------------
   All service names, itineraries, timings and included /
   excluded items come directly from Mustapha's catalogue.
   Day excursions and short experiences do not list included /
   excluded items in the catalogue, so those arrays are left
   empty and the site asks the customer to confirm with
   Mustapha on WhatsApp instead.
   No prices are shown anywhere — by design.
   ============================================================ */

const WHATSAPP_NUMBER = "212699943935"; // Mustapha, international format (no "+")

const SERVICES = [
  {
    id: "airport-transfer",
    category: "transfer",
    title: "Airport Transfer — Marrakech Menara",
    short: "Door-to-door arrival and departure transfers between Marrakech Menara Airport and your hotel or riad, arranged directly with Mustapha.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/87dc4d91c90e.jpg",
    duration: "Matched to your flight",
    departure: "Marrakech Menara Airport (RAK)",
    location: "Marrakech Menara Airport (RAK)",
    description:
      "Mustapha organises private transfers between Marrakech Menara Airport and your hotel, riad or the city's bus and train stations, for arrivals and departures at any hour. Send your flight details on WhatsApp and he will confirm the pickup arrangements and the price directly with you — no payment is taken on this website.",
    itinerary: [],
    highlights: [
      "Arrival and departure transfers",
      "Marrakech Menara Airport ↔ your hotel, riad or station",
      "Send your flight number on WhatsApp to arrange pickup",
      "Price confirmed directly by Mustapha — no online payment"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "marrakech-city",
    category: "day",
    title: "Marrakech City Visit",
    short: "A guided visit of the red city — Jemaa el-Fna, the Koutoubia, the Bahia Palace and the labyrinth of the souks.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/8efc72b81787.jpg",
    duration: "Half-day or full day",
    departure: "Time to suit you",
    location: "Marrakech medina",
    description:
      "Discover Marrakech, the famous red city, with Mustapha: the Koutoubia mosque and its landmark minaret, the Bahia Palace with its painted rooms and courtyards, the lively souks of the medina, and Jemaa el-Fna square — UNESCO intangible heritage — with its storytellers, musicians and food stalls. Half-day and full-day visits are possible, and Mustapha adapts the route to what you most want to see. Confirm the programme and meeting point with him on WhatsApp.",
    itinerary: [],
    highlights: [
      "Jemaa el-Fna square and the Koutoubia minaret",
      "Bahia Palace and the souks of the medina",
      "Half-day or full-day, route adapted to you",
      "Meeting point arranged on WhatsApp"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "jardin-majorelle",
    category: "day",
    title: "Jardin Majorelle & Yves Saint Laurent",
    short: "The iconic cobalt-blue botanical garden created by painter Jacques Majorelle and later restored by Yves Saint Laurent.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/3c2c63faa284.jpg",
    duration: "Around 2 hours",
    departure: "Timed entry — booked in advance",
    location: "Guéliz district, Marrakech",
    description:
      "The Jardin Majorelle is one of the most visited places in Morocco: a botanical garden created by the French painter Jacques Majorelle around his cobalt-blue studio, and later bought and restored by Yves Saint Laurent and Pierre Bergé. Cacti, bamboo, water lilies and the famous blue villa make it a quiet, photogenic stop in the middle of the city. Visitor numbers are limited per time slot, so tickets need to be arranged in advance — send Mustapha a message and he will organise the tickets and the transport.",
    itinerary: [],
    highlights: [
      "Cobalt-blue studio and botanical garden",
      "Restored by Yves Saint Laurent and Pierre Bergé",
      "Cacti, bamboo and water-lily ponds",
      "Tickets and transport arranged by Mustapha"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "imlil",
    category: "day",
    title: "Imlil & High Atlas Day Trip",
    short: "A Berber mountain village at the foot of Toubkal — walnut groves, mule trails, waterfalls and mint tea with a local family.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/e45c884f4969.jpg",
    duration: "Full day",
    departure: "Morning departure — confirm on WhatsApp",
    location: "High Atlas, about 1.5 hours from Marrakech",
    description:
      "Imlil is a Berber village high in the High Atlas, the traditional starting point for treks to Mount Toubkal — at 4,167 metres, the highest peak in North Africa. The village sits among walnut groves and terraced fields, with mule trails leading to viewpoints, waterfalls and neighbouring villages. Mustapha drives you there via Asni, arranges a walk with a local guide or a mule, and stops for mint tea with a village family. Confirm the length of the walk and the lunch arrangements with him on WhatsApp.",
    itinerary: [],
    highlights: [
      "Berber village at the foot of Mount Toubkal",
      "Walks and mule trails with mountain views",
      "Mint tea with a local family",
      "Scenic drive through Asni"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "three-valleys",
    category: "day",
    title: "Three Valleys of the Atlas Day Trip",
    short: "A full-day loop through the foothills of the High Atlas — Berber villages, terraced valleys, waterfalls and panoramic roads.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/88eba4ec8b79.jpg",
    duration: "Full day",
    departure: "Morning departure — confirm on WhatsApp",
    location: "High Atlas foothills",
    description:
      "The Three Valleys excursion links three of the beautiful valleys of the High Atlas foothills in one day: winding roads with constant views of the mountains, Berber villages with their terraced fields, rivers and waterfalls, and stops for mint tea with local families. It is the easiest way to experience everyday mountain life around Marrakech without a long hike. Mustapha adapts the route and the stops to the season and to what you would like to see — confirm the details with him on WhatsApp.",
    itinerary: [],
    highlights: [
      "Three valleys of the High Atlas in one loop",
      "Berber villages and terraced fields",
      "Waterfall and viewpoint stops",
      "Mint tea with local families"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "agafay-dinner",
    category: "extra",
    title: "Dinner in the Agafay Desert",
    short: "An evening in the Agafay stone desert — sunset views, dinner under tents, music and a campfire atmosphere, close to Marrakech.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/b0e51145c4ea.jpg",
    duration: "Evening",
    departure: "Late-afternoon pickup — confirm on WhatsApp",
    location: "Agafay desert, about 40 minutes from Marrakech",
    description:
      "The Agafay is a stone desert of rolling hills just outside Marrakech — Sahara landscapes without the long drive. You leave the city in the late afternoon, watch the sun set over the hills, then sit down to a traditional dinner at a desert camp: tents, carpets, music around the fire. A camel ride can be added on request. Mustapha arranges the whole evening — pickup, the camp and the menu — and confirms all the details with you on WhatsApp.",
    itinerary: [],
    highlights: [
      "Sunset over the Agafay stone desert",
      "Traditional dinner in a desert camp",
      "Music and campfire atmosphere",
      "Optional camel ride",
      "About 40 minutes from Marrakech"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "zagora-2day",
    category: "multi",
    title: "2-Day Sahara Tour to Zagora",
    short: "Cross the High Atlas and the Drâa Valley, ride a camel at sunset and sleep in a Berber tent camp near Zagora.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/bbb8c1e0053e.jpg",
    duration: "2 days · 1 night",
    departure: "7:00 AM from Marrakech",
    description:
      "A compact first taste of the Sahara. You leave Marrakech early, cross the Tichka Pass at 2,260 m, visit the famous kasbah of Aït Benhaddou, then follow the palm groves of the Drâa Valley all the way to Zagora. A 1h30 camel ride brings you to the camp at sunset, and you spend the night in a Berber tent before returning to Marrakech the next day.",
    itinerary: [
      { time: "Day 1 · Marrakech → Zagora", text: "Departure from Marrakech at 7:00 in the morning, crossing the Tichka Pass (2,260 m). Visit of the Kasbah of Aït Benhaddou, then lunch in Ouarzazate with a visit of the city's kasbah. You then traverse the charming Drâa Valley to reach Zagora. A 1h30 camel ride takes you to the camp to admire the sunset. Night in a Berber tent." },
      { time: "Day 2 · Zagora → Marrakech", text: "Departure from Zagora back to Marrakech via Agdz and Ouarzazate, with lunch in Ouarzazate, a visit of the city's kasbah and the cinema studio (depending on time available), crossing the Tichka Pass on the way to Marrakech." }
    ],
    includes: [
      "Transport",
      "Driver-guide",
      "Camp lodging with dinner and breakfast at Zagora",
      "Camel ride"
    ],
    excludes: [
      "Lunch (midday meals)",
      "Drinks",
      "Entrance fees to the kasbahs"
    ]
  },
  {
    id: "merzouga-3day",
    category: "multi",
    title: "3-Day Sahara Tour to Merzouga",
    short: "Kasbahs, gorges and the great dunes of Erg Chebbi — two nights on half board and camel rides at sunset and sunrise.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/59fd2038b58f.jpg",
    duration: "3 days · 2 nights",
    departure: "7:00 AM from Marrakech",
    description:
      "The full Sahara experience. This three-day journey links Marrakech to the great dunes of Merzouga through the kasbah of Aït Benhaddou, the Skoura oasis, the Valley of Roses, the Dadès and Todra Gorges and the desert towns of Rissani and Erfoud. One night is spent in a hotel at the Dadès Gorges and one in a desert camp at the foot of the dunes, with a camel ride at sunset and another at sunrise.",
    itinerary: [
      { time: "Day 1 · Marrakech → Dadès Gorges", text: "Departure from Marrakech at 7:00 in the morning by minibus or 4x4, crossing the Tichka Pass (2,260 m). Visit of the Berber village and Kasbah of Aït Benhaddou, lunch in Ouarzazate with a visit of the city's kasbah. Continue through the Skoura oasis, Kalaat M'gouna and the Valley of Roses to reach the Dadès Gorges. Overnight in a hotel on half board." },
      { time: "Day 2 · Dadès Gorges → Merzouga", text: "Visit of the Dadès Gorges, then on towards Merzouga through the Valley of a Thousand Kasbahs, Tinghir with its palm grove and kasbah, the Todra Gorges, Rissani, Erfoud and the Tifilalte oasis. A 2-hour camel ride at sunset brings you to the Erg Chebbi camp. Overnight in camp on half board." },
      { time: "Day 3 · Merzouga → Marrakech", text: "Admire the sunrise, then a 2-hour camel ride back to Merzouga. Return to Marrakech through Ouarzazate, with lunch, a visit of the city's kasbah and the cinema studio (depending on time availability). Arrival in Marrakech around 7:30 PM." }
    ],
    includes: [
      "Transport (minibus or 4x4)",
      "Hotel lodging with dinner and breakfast at the Dadès Gorges",
      "Camp lodging with dinner and breakfast at Merzouga",
      "Camel rides (sunset and sunrise)"
    ],
    excludes: [
      "Lunch (midday meals)",
      "Drinks",
      "Entrance fees to the kasbahs"
    ]
  },
  {
    id: "essaouira",
    category: "day",
    title: "Essaouira Day Trip",
    short: "The windy city of the Atlantic: a UNESCO-listed medina, blue fishing boats, seafood lunch and argan-wood craftsmen.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/5c0533045019.jpg",
    duration: "Full day",
    departure: "8:00 AM – 7:00 PM",
    description:
      "Essaouira lies about 170 km from Marrakech on Morocco's Atlantic coast. Its beautiful medina — the old town — is declared a UNESCO World Heritage site, surrounded by ramparts that protect it from the winds and the sea, and it surprises by its small, straight streets. The city is known for its thuja wood work and silver, and its fishing port with the boats painted in blue is one of its most loved sights. Near the port you can taste a seafood lunch of delicious Atlantic fish after visiting the port with its bronze cannons. Essaouira is also a place for activities such as quad biking, dromedary rides and especially surfing.",
    itinerary: [],
    highlights: [
      "UNESCO-listed medina and ramparts",
      "The blue fishing port and bronze cannons",
      "Seafood lunch by the Atlantic",
      "Argan-wood craft workshops",
      "Optional quad, dromedary or surfing activities"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "ouzoud",
    category: "day",
    title: "Ouzoud Waterfalls Day Trip",
    short: "A spectacular waterfall of more than 100 metres in the Atlas, with paths down to the base of the falls among the olive trees.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/19df059e7875.jpg",
    duration: "Full day",
    departure: "8:00 AM – 7:00 PM",
    description:
      "This splendid waterfall, more than 100 metres high, is one of the most remarkable natural attractions of the Moroccan Atlas. A path leads you among the olive trees at the foot of the cascades, offering closer and closer views of the falls — you can go down almost to the bottom of the gorge, where the torrent crashes down with a deafening noise. Another path allows you to climb up to the top of the fall, from where the view over the chasm is impressive.",
    itinerary: [],
    highlights: [
      "Waterfalls of more than 100 metres",
      "Walkways among the olive groves",
      "Viewpoints at the base and the top of the falls",
      "A full day in the Atlas countryside"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "ourika",
    category: "day",
    title: "Ourika Valley Day Trip",
    short: "A refreshing escape into the High Atlas — Berber villages, riverside meadows, a famous Monday souk and Setti Fatma.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/252b99f86ea4.jpg",
    duration: "Full day",
    departure: "9:00 AM – 5:00 PM",
    description:
      "A trip to the Ourika Valley is a great escape from the heat and noise of Marrakech. Just 30 km from the city, the valley plunges into the High Atlas and reveals a small river bordered by \"beaches\" of greenery, whose grass stays green even in midsummer. The high peaks rise between reddish slopes where the Berber villages and their cultivation terraces cling boldly to the mountainside. There is a great Monday souk at one of the roadside villages, and 7 km further you reach Setti Fatma — the most attractive spot of the valley.",
    itinerary: [],
    highlights: [
      "Only 30 km from Marrakech",
      "Berber villages and terraced hillsides",
      "The lively Monday souk",
      "Setti Fatma at the end of the valley"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "aitbenhaddou",
    category: "day",
    title: "Aït Benhaddou & Ouarzazate Day Trip",
    short: "The UNESCO-listed clay kasbah of Aït Benhaddou — a famous film set — and the desert gateway city of Ouarzazate.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/d351d8992b8f.jpg",
    duration: "Full day",
    departure: "7:00 AM – 7:00 PM",
    description:
      "About 30 kilometres before Ouarzazate stands the Kasbah of Aït Benhaddou — classified as universal heritage by UNESCO. This fortified village of clay and stone, surrounded by walls with monumental gates, is one of the most attractive sites in Morocco and world-famous as a film set: movies like Lawrence of Arabia and Gladiator were shot here. At the threshold of the great south rises majestic Ouarzazate, a striking mixture of oasis, kasbahs and flourishing valleys, with the great Kasbah of Taourirt and its craft centre, facing a rocky vastness swept by the winds of the Sahara.",
    itinerary: [],
    highlights: [
      "UNESCO World Heritage kasbah of Aït Benhaddou",
      "Film location of Gladiator and Lawrence of Arabia",
      "Ouarzazate and the Kasbah of Taourirt",
      "Extraordinary landscapes crossing the High Atlas"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "camel-palmeraie",
    category: "extra",
    title: "Camel Ride in the Marrakech Palmeraie",
    short: "A dromedary ride through the Palmeraie of Marrakech — traditional villages and an oasis of more than 150,000 palm trees.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/d07a4ed5bade.jpg",
    duration: "1h – 1h30 ride",
    departure: "Departs between 9:00 AM and 5:00 PM",
    description:
      "Enjoy a ride of one hour to one hour and a half on dromedary back through the Palmeraie of Marrakech — a great Sahara-flavoured experience without leaving the city. You explore traditional villages and visit a beautiful oasis of more than 150,000 palm trees, with lovely panoramic views. Departure between 9:00 AM and 5:00 PM, at whatever hour suits you.",
    itinerary: [],
    highlights: [
      "1 to 1.5 hour dromedary ride",
      "The Palmeraie oasis — 150,000+ palm trees",
      "Traditional villages and panoramic views",
      "Flexible departure between 9:00 AM and 5:00 PM"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "chez-ali",
    category: "extra",
    title: "Chez Ali Dinner Show",
    short: "A dinner-show under Berber tents: traditional Moroccan cuisine with folkloric troupes, musicians and fantasia horsemen.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f15d9ef3fc59.jpg",
    duration: "Evening",
    departure: "8:00 PM – midnight",
    description:
      "Chez Ali invites you to a dinner-show under Berber tents. Traditional dishes of Moroccan cuisine are served while folkloric groups representing all of Morocco perform: musicians, fantasia horsemen and much more — a festive introduction to Moroccan traditions, all within one evening.",
    itinerary: [],
    highlights: [
      "Dinner under traditional Berber tents",
      "Folkloric groups from across Morocco",
      "Fantasia horsemen and live musicians",
      "8:00 PM to midnight"
    ],
    includes: [],
    excludes: []
  },
  {
    id: "quad-halfday",
    category: "extra",
    title: "Quad Biking Excursion",
    short: "Ride through Berber villages, cross rivers with Atlas panoramas, and finish with mint tea with a local family.",
    image: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/0e743ff9a42f.jpg",
    duration: "Half-day",
    departure: "9:00 AM or 2:00 PM",
    description:
      "Cross Berber villages and pass through rivers with a panoramic view over the Atlas mountains, then pause for a mint-tea break at a local family's home. Departure at 9:00 AM or 2:00 PM — a perfect half-day of adventure close to Marrakech.",
    itinerary: [],
    highlights: [
      "Quad ride through Berber villages",
      "River crossings and Atlas panoramas",
      "Mint-tea break with a local family",
      "Morning or afternoon departure"
    ],
    includes: [],
    excludes: []
  }
];

const CATEGORIES = [
  { id: "all", label: "All experiences" },
  { id: "transfer", label: "Airport transfers" },
  { id: "day", label: "Day excursions" },
  { id: "multi", label: "Sahara tours" },
  { id: "extra", label: "Short & evening" }
];
