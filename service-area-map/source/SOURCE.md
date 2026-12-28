# Service Area Map — Source Layer

The one source for the service-area map and ZIP checker. The page is a
reflection of this layer — never the reverse.

- **The area is the sum union of the 20 cities** in the PTMD source data
  (`PTMD-SOURCE-DATA-2026-12-25.md`): Apex, Cary, Durham, Garner, Mebane,
  Clayton, Raleigh, Sanford, Wendell, Pinehurst, Pittsboro, Greensboro,
  Knightdale, Chapel Hill, Morrisville, Rocky Mount, Wake Forest,
  Fuquay-Varina, Holly Springs, Southern Pines.
- **Rule:** in area = inside that union. No state shortcuts — the v1 rule
  (all NC + SC + a Virginia allowlist) is gone.
- **Boundaries:** each city's OpenStreetMap relation, recorded per city in
  `service-area-source.json` with its osm.org link. Union built with
  shapely: seam closing, parcels under ~0.5 km² dropped, holes under
  ~10 km² filled, simplified to 0.001°. 50 parts, 4,685 points.
- **Tests:** Raleigh, Cary, Greensboro, Rocky Mount, Southern Pines test
  inside; Charlotte, Columbia SC, Richmond VA, Asheville, Wilmington test
  outside — run against the shipped rings with the page's own logic.
- **Search:** the ZIP/city lookup uses an external geocoder; the map
  library is Leaflet 1.9.4 via unpkg.
