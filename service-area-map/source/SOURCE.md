# Service Area Map — Source Layer

The one source for the service-area map and ZIP checker. The page is a
reflection of the data here — never the reverse.

- **Area polygon:** 4 rings, 1,423 points. Bounds lat 32.03–37.62,
  lng −84.32 to −75.46 (extracted verbatim into `service-area-source.json`).
- **Rule (from the page's own code):** North Carolina or South Carolina →
  in area. Virginia → in area if the county/city is on the 67-name
  allowlist, else the polygon decides. Anything else → the polygon decides.
- **Search:** the ZIP/city lookup uses an external geocoder; place data is
  not baked into the page. Map library: Leaflet 1.9.4 via unpkg.

## Conflict — read before trusting the area

The encoded area is all of NC + SC + a Virginia slice. Prime Time's
recorded service area is **Raleigh NC & the Triangle**. This polygon came
with the ChatGPT-built page and has **not** been confirmed by the business.
Until Lamar confirms the true area, this layer records what the page does —
it does not certify where Prime Time actually works.
