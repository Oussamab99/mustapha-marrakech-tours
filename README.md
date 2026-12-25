# Mustapha · Marrakech & Sahara Tours — booking website

A mobile-first booking website for Mustapha, who offers airport transfers,
Marrakech city visits, day trips, desert dinners and multi-day Sahara
itineraries from Marrakech. Every experience has its own page
(`tours/<id>.html`) with photo, description and a WhatsApp booking form.

**Live site:** https://oussamab99.github.io/mustapha-marrakech-tours/

## How it works

1. Customers browse the 15 experiences and filter by category
   (airport transfers / day excursions / Sahara tours / short & evening).
2. Each card opens the experience's own page: photos, description,
   highlights, itinerary and what is included / not included.
3. They fill in a booking request form (date, group size, name, contact, pickup, notes).
4. The site opens WhatsApp with the full booking request pre-written:
   `https://wa.me/212699943935?text=...`

No prices, no payment — the site sends a **booking request** only. Mustapha
confirms availability and price directly with the customer on WhatsApp.

## Content

The 9 catalogue services (Zagora, Merzouga, Essaouira, Ouzoud, Ourika,
Aït Benhaddou, camel ride, Chez Ali, quads) come from Mustapha's service
catalogue, including their itineraries and included/excluded lists.
The 6 services added on his request (airport transfers, Marrakech city
visit, Jardin Majorelle, Imlil, Three Valleys, Agafay dinner) are not in
the catalogue, so their pages describe the experience in general terms
and ask the customer to confirm details and price with Mustapha on WhatsApp.

## Editing the services

All content lives in `js/data.js` (`SERVICES` array) — edit titles,
descriptions, photos or itineraries there and the cards, filters and
product pages update automatically. Only when **adding or removing** a
service, regenerate its page shell: `node scripts/gen-shells.js`
(requires Node.js) — or copy an existing `tours/<id>.html` shell and
change the `data-tour` attribute on its `<body>` to the new id.

## Deployment

The site is published with GitHub Pages from the `main` branch
(Settings → Pages → Deploy from a branch → main / root).
