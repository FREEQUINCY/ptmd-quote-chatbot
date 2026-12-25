# PTMD Quote Chatbot — Note for the Next Worker (2026-12-25)

## Live chain
Quote page (this repo, GitHub Pages) → Worker `ptmd-master-booking-preview` → relay Worker `smartforms-ptmd` at POST `/v1/internal/master-message` (exact path, no suffix) → Resend sends both emails. Master also writes the Urable customer and the Canonical Analytics Sheet ("Booking Requests").

## Live versions (verified 2026-12-25)
- Master: 850c7da0 — receipt check in its original form (ok + businessId + guestId only).
- Relay: 75cd09e3 (Dec 14 production). The Dec 20 version d5f561f7 is a SIM — never deploy it as production.

## Coding standard
- One source: deployed code is the truth. Files on the Mac under Crystal-PTMD/engineering are candidates, NOT deployed code, unless verified live.
- Read code at the source, zero-token: GitHub repos via raw/clone/local copy (public repos need no browser, no sign-in); deployed-source files live on the Mac under Crystal-PTMD/engineering. The browser is for actions and click-verification only, never for reading code.
- Surgical edits only: one change, in place, via dashboard quick-edit. Verify live after every change.
- Interface contracts: never add a check that demands a field the other side does not send. (The emailTemplate receipt echo broke every submit Dec 21–25 while emails sent fine.)
- Verify where it lands, not where it is sent: customer inbox, PTMD inbox, the Urable customer, the Sheet row.
- Customer page: no narration. Pressing send opens Messages with the prefilled text. Never mention email, backup, or sync to the customer.
- Test with the canary (Ryan) and delete test customers/rows when done.

## Still open
- Urable quote note: customer is created, but vehicle/job/quote contents do not land yet.
- Page: add-on prices (oil change, window tint) show no dollar price.
- D1 has inert "pending" test message requests from 2026-12-25 — harmless, leave them.
- Reviews-feed move to GitHub (minus the review-count header) is queued.
