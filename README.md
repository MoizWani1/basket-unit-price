# Basketwise | Grocery Unit Price & Basket Planner

Everyday grocery shopping gets harder when two shops use different pack sizes or multibuys. [NIST's Unit Pricing Guide](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/1181e2025/NIST.SP.1181e2025.html) describes consistent unit pricing as a way to compare quantities and value. Basketwise extends this idea to **whole-pack shopping**: the cheapest per kg is not necessarily the cheapest way to buy enough for dinner.

## Features
- Item-first market layout with a live itemized receipt; jump to the receipt on mobile.
- Compare weight (g/kg), volume (mL/L) and item count separately; unit prices match equivalent measures.
- Define needed quantity and allowed surplus, then compare repeatable whole-deal offers (e.g. 2 × 750 g for a single deal price).
- Use exact minimum cost mixed-deal optimization within the chosen quantity bounds; tie-break toward smaller surplus.
- Track a basket budget and cost differences against the first entered offer (regular purchase) for each product. Baselines that break the surplus limit are explicitly flagged.
- Local saved shopping list and CSV export, including recommended numbers of deals. Fictional sample list.
- No logins, cloud database, external scripts, price feeds, or analytics. Changing currency changes its label, not the numeric value.

## Run
Serve the folder over HTTP (ES modules require it); `python3 -m http.server 8000` and visit `http://localhost:8000/`. GitHub Pages can serve this folder without a build process. Run pure computation tests with `node --test core.test.mjs` (Node 18+).

## Algorithm and limits
Convert both input and deal units to whole grams, millilitres, or count. Represent currency in integer cents. Dynamic programming finds minimum cost per reachable quantity, normalizing with the GCD of offer sizes, then returns the lowest-cost feasible total. Maximum normalized search size 100,000 positions; large inputs produce a visible error. Assumes repeatable deals, available stock, and identical products by category. Does not account for coupons, taxes not included in entered prices, per-shop travel cost, deal stock, or cross-category promotions. Budget is a check, not a guarantee; partial totals are labeled. Data stays in this browser's local storage; export before clearing site data. All sample prices are illustrative, not current retailer quotes.

Built independently in vanilla semantic HTML, CSS and ES modules. No external dependencies.

## Live application

[Open the web app](https://moizwani1.github.io/basket-unit-price/).

## Interface preview

![Desktop application preview](screenshots/desktop.png)

UI component attribution: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
