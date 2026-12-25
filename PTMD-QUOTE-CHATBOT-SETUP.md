# PTMD Quote Chatbot — Full Setup (locked 2026-12-25)

The complete, verified state of the Prime Time Mobile Detailing quote chatbot:
what it is, how it is wired, what broke, what was fixed, and the standard the
next worker follows. Verified live on 2026-12-25, at the deepest sources.

## What the customer experiences

1. Customer fills the quote chat (vehicle → service → condition → package →
   add-ons → contact → ZIP) and presses **Request a final quote**.
2. The press opens Messages with a prefilled text to Prime Time
   (+1 919-436-0143) during the same tap. The customer sends it when ready.
   **No on-page narration**: no "quote received", no mention of email,
   backup, or sync. The customer never knows email exists.
3. Behind the press, silently: PTMD's inbox gets the business copy, the
   customer's inbox gets the guest copy, the lead lands in Urable, and the
   row lands in the Google Sheet.

## Live chain

```
Quote page (GitHub Pages: FREEQUINCY/ptmd-quote-chatbot,
  quote-chatbot-preview/index.html, embedded via iframe)
  → POST /api/sessions, /api/answers            (form state + telemetry)
  → POST /api/booking-messages/quote-confirmation-v1
        Worker: ptmd-master-booking-preview
        1. session must be Urable-linked (else 503)
        2. syncUrableQuoteNote: PATCH quote text into the Urable
           customer's `notes` field (marker: "PTMD quote request <id>"),
           then read back and require the note to be present
        3. relay call (below) — both emails must confirm
        4. recordMessageLead: message_sent event + Sheet write;
           delivery counts only when BOTH booking_sheet_delivery rows
           (receiver_event_row AND receiver_request_row) are set
  → Relay: Worker smartforms-ptmd
        POST /v1/internal/master-message   (exact path — no suffix)
        header X-PTMD-Relay-Token = MASTER_REMINDER_RELAY_SECRET
        body: requestId, sessionId, firstName, email, phone, service,
              message, emailTemplate (optional, informational only)
        sends via Resend from quotes@mail.primetimemobiledetail.com:
          business copy → PTMD_BUSINESS_EMAIL (subject "New detail
            message · <name>", body carries Session + Request IDs)
          guest copy → customer ("We received your Prime Time message")
        returns { ok: true, businessId, guestId }
  → Urable: customer created/linked at the contact step; quote in notes.
  → Google Sheet "Prime Time Mobile Detail — Canonical Analytics"
    (1cIFVOkxIsapZJ9zyJ7F2sWyqVnpnP0v-QZc2Xb5MqU0), tab "Booking Requests".
  → D1 ptmd-booking-preview: booking_sessions, booking_events,
    booking_message_requests, booking_sheet_delivery.
```

## Contracts (do not break these)

- Master accepts the relay receipt iff: response ok AND `receipt.ok === true`
  AND `businessId` AND `guestId` present. **Nothing else.** Never demand a
  field the relay does not send.
- The relay route is the exact path `/v1/internal/master-message`.
  A suffixed path (`/homepage-quote-v1`) is 404 — it does not exist.
- The page's success check expects the master response to carry
  `urableConfirmed: true`, `emailConfirmed: true`,
  `emailTemplate: 'homepage-quote-v1'` (the master includes it; the relay
  is not involved in that field).
- Emails carry no job ID. Business copy carries Session + Request IDs.
  The Urable link is by customer, not by job.

## Live versions (verified 2026-12-25)

- Master `ptmd-master-booking-preview`: **850c7da0** (receipt check in
  original form; relay path = plain path; github.io in CORS allowlist).
- Relay `smartforms-ptmd`: **75cd09e3** (Dec 14 production).
  Version d5f561f7 (Dec 20) is a **SIM** ("no production deployment") —
  never promote it as production.
- Page: GitHub `FREEQUINCY/ptmd-quote-chatbot` main = production.
  The old Cloudflare Pages host
  (90836c1a.ptmd-service-grid-review.pages.dev) is the legacy copy.

## What broke (Dec 21–25) — four stacked layers

1. **Preflight 501** — older master versions lacked the
  `/api/booking-messages/quote-confirmation-v1` OPTIONS route.
2. **Relay 404** — the Dec 21 candidate master called
  `/v1/internal/master-message/homepage-quote-v1`; the production relay
  only serves the exact path.
3. **Receipt handshake** — the candidate master also demanded
  `receipt.emailTemplate === 'homepage-quote-v1'` from the relay, whose
  receipt never contains it. Every homepage-quote submit failed with
  EMAIL_PROVIDER_UNCONFIRMED *after both emails had already sent*
  (proven in the canary inbox). The original master (Dec 18,
  master-staging-worker.js) never had this condition.
4. **Narration on the page** — success showed "Quote received. Your
  prefilled text is ready in Messages…" — removed; send now goes straight
  to Messages, silent.

Fixes applied 2026-12-25: newest master promoted; relay path corrected to
the plain path (one string); receipt condition neutralized to the original
form (one string); page narration strings emptied (three strings, GitHub
copy). Each fix verified live before the next.

## Coding standard (standing)

- **One source.** Deployed code is the truth. Mac files under
  `Crystal-PTMD/engineering/` are candidates, NOT deployed code, unless
  verified live. Reflections (pages, feeds, dashboards) never outrank
  their source.
- **Read at the source, zero-token.** GitHub via raw/clone/local copy
  (public repos need no browser, no sign-in). Deployed-source files live
  on the Mac. The browser is for actions and click-verification only —
  never for reading code.
- **Scratch, then mirror.** Write code fully in local scratch first,
  then mirror the finished file to its target in one move. Never author
  code inside browser editors.
- **Surgical edits.** One change, in place. Verify live after each.
- **Verify where it lands**, not where it is sent: PTMD inbox, customer
  inbox, the Urable customer, the Sheet row, the customer's screen.
- **Test on the canary** (Ryan) and delete test customers/rows after.
- **Decisions about the work are verified at the deepest source** —
  never at a reflection, a copy, or a secondhand report.

## Verification protocol (the five points)

A submit counts as working only when ALL five are seen where they land:
1. PTMD inbox — business copy delivered (relay receipt carries its ID).
2. Customer inbox — guest copy delivered.
3. Urable — customer exists with the quote in its notes.
4. Text messages — the press opens Messages with the prefilled text.
5. Google Sheet — the row is in "Booking Requests".

## Still open (as of lock-in)

- Urable holds the quote in customer **notes** only — no vehicle record,
  job, or quote object is created. That is the current design, not a bug;
  changing it is a build decision for Ryan.
- Page: add-on prices (oil change, window tint) show no dollar price.
- Reviews-feed (smartforms-ptmd-frontend.pages.dev/reviews-feed/) moves
  to GitHub next, minus its review-count header; new embed code to Ryan.
- Full customer-journey schema (visitor → form events → lead → booking
  request → Urable → booking) extends the Canonical Sheet next.
- D1 holds inert "pending" test message requests from 2026-12-25 —
  harmless; leave them.
- Mac local Wix repo is diverged from origin — pull before any push.
