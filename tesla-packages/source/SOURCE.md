# Tesla Packages — source layer

- **What this is:** the Tesla packages embed, a reskin of the homepage Packages & Pricing section (freequincy.github.io/section.html?section=packages), carrying the Tesla packages instead of the car packages.
- **Data source:** Urable catalog, read live 2026-12-28 — 18 Tesla products (6 tiers × 3 model groups), with prices, durations and descriptions. Machine copy: `tesla-source.json` beside this file. The page is generated from that file; the data is not retyped.
- **Links:** every Book button points at the product's own Urable page, `app.urable.com/products-services/<product id>` — the same links the shop uses.
- **Tiers:** Light $120/$140/$160 · Big Time $220/$260/$280 · Show Time $320/$360/$380 · Prime Time $420/$460/$480 · Platinum $520/$560/$580 · Diamond $900/$1,100/$1,200 (Model 3 & S / Model X & Y / Cybertruck).
- **Design:** mirrored from the packages section — same cards, same featured dark row (Big Time), same tabs pattern; the vehicle tabs are the three Tesla model groups. Tesla has no Interior Only / Exterior Only variants in the catalog, so that tab row is not carried over.
