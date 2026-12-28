# Reviews — Source Layer

The one source for the Prime Time reviews feed. Every copy of the feed
(Pages, Worker, GitHub) is a reflection of this layer — never the reverse.

- **Total:** 536 reviews — Google 494 · Yelp 42
- **Stars:** 453 five-star · 17 four · 7 three · 9 two · 50 one
- **Dates:** 2019-07-10 → 2026-11-18
- **Google place:** 0x0:0x9c5ccf9cb3328277 (all 494 Google records)
- **Header claim:** Google 4.7/5 (600+) — verified by Ryan across multiple
  Google locations (locations since cleaned up), 2026-12-28.
- **Per-review source:** every record in `reviews-source.json` carries its
  own `sourceUrl` back to the original review (Google Maps review link;
  Yelp: https://www.yelp.com/biz/prime-time-raleigh…).
- **Link check:** sample of 6 Google source links resolved HTTP 200 on
  2026-12-28. Full click-verification of all 536 is a separate pass.

Feed: `../index.html` renders this dataset. If a number on the feed and a
number here disagree, here wins.
