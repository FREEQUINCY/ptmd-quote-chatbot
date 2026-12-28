# Profiles Rail (Logos) — Source Layer

The one source for the profiles rail. The page is a reflection of the
catalog here — never the reverse.

- Asset paths were root-absolute (`/assets/...`) on the old host and broke under the repo subpath; made relative on 2026-12-28. The files themselves were always in the repo.
- **Scrolling (Ryan, 2026-12-28):** the rail rolls continuously and never pauses on hover. Visitors can side-scroll it themselves — touch swipe, trackpad, wheel, or mouse drag — and it wraps seamlessly (identical runs, offset by one run width). While a visitor is actively scrolling it yields, then glides on.
- **Intended behaviour (Ryan, 2026-12-28):** the links stay behind the logos — in the catalog and in the markup — but users cannot click them. Anchors carry `pointer-events:none` and no keyboard focus. Display-only for now.
- 12 platforms, 11 linked. Every link checked 2026-12-28 and recorded in
  `profiles-source.json` (Yelp, BBB and LinkedIn bot-wall scripted checks;
  their listings are verified in the Business Connections document).
- **Bing has no link** — no Bing listing exists yet. Business Connections
  lists it as a create-item (Bing Places). The logo stays; the link waits.
- **YouTube links a video and Pinterest a pin** — no channel/profile URL
  is on record anywhere. Recorded here so the gap is visible, not hidden.
- The business this rail speaks for serves the 20 North Carolina cities
  in `PTMD-SOURCE-DATA-2026-12-25.md` — the same source the service-area
  map is built from.
