# Mustapha · Marrakech & Sahara Tours — booking website

A mobile-first, single-page booking website for Mustapha, who offers day trips
and multi-day Sahara itineraries from Marrakech.

**Live site:** https://oussamab99.github.io/mustapha-marrakech-tours/

## How it works

1. Customers browse the experiences and filter by category (day trips / multi-day Sahara).
2. They open a service to see the itinerary and what is included / not included.
3. They fill in a booking request form (date, group size, name, contact, pickup, notes).
4. The site opens WhatsApp with the full booking request pre-written:
   `https://wa.me/212699943935?text=...`

No prices, no payment — the site sends a **booking request** only. Mustapha
confirms availability and price directly with the customer on WhatsApp.

## Content

All service names, itineraries, timings and included/excluded items in
`js/data.js` come from Mustapha's service catalogue. Day excursions and short
experiences list no included/excluded items in the catalogue, so their detail
views show a note asking the customer to confirm the details with Mustapha.

## Editing the services

All tour data lives in `js/data.js` (`SERVICES` array). Add, remove or edit
entries there — the cards, filters and detail views update automatically.

## Deployment

The site is published with GitHub Pages from the `main` branch
(Settings → Pages → Deploy from a branch → main / root).
