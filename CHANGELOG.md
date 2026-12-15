# Changelog

## 0.2.5 (2026-12-15)

### Changed

- **Admin sidebar grouping.** All three Eventual RSVP – Registrations pages (`Registrations`, `Door list`, `Registration settings`) now declare `"group": "Eventual RSVP"` so EmDash 1.8 and later group the Eventual RSVP suite under one collapsible sidebar folder.
- **Masked Turnstile secret field.** The Cloudflare Turnstile secret key input on **Registration settings** now uses Block Kit `secret_input`, keeping saved secrets masked in the browser while preserving existing KV storage (no `EMDASH_ENCRYPTION_KEY` required).
- **Turnstile configuration diagnostics.** Misconfigured Turnstile setups (`missing-input-secret`, `invalid-input-secret`, `bad-request`, or missing outbound HTTP) now log an error via `ctx.log.error` while still returning a generic failure to visitors.
- **Actor attribution in delete-guard logs.** Blocking deletion of an event with live registrations now includes `event.actor.id` when provided by EmDash 1.8.0+.
- **Tested on EmDash 1.8.0** (`emdash`, `@emdash-cms/admin`, and `@emdash-cms/blocks` `1.8.0`, `@emdash-cms/plugin-test` `0.2.16`). The peer range stays `>=1.2.0 <2.0.0`. No permission or schema changes.

## 0.2.4 (2026-12-09)

### Fixed

- **Number settings refuse decimals.** EmDash 1.7 lets the admin's number fields take decimals. A value that is not a whole number of 0 or more (such as 12.5 or -3) for places, most places per booking, hours to decide, reminder hours or retention days is now refused with a message naming the field, and nothing in that form is saved; the form shows what was typed. Before, such a value was silently replaced: by the saved value, by a default (24 reminder hours) or by rounding. An empty reminder or retention field sent by a script now keeps the saved value instead of turning reminders off or setting 30 days. Whole numbers outside a field's range are still brought into range, as before.
- The two new admin texts are in all 21 languages, from `@vermeulen.solutions/eventual-locales` 0.1.13.

### Changed

- Developed and tested against EmDash 1.7.1 (`@emdash-cms/blocks` 1.7.1, `@emdash-cms/plugin-cli` 0.13.9, `@emdash-cms/plugin-test` 0.2.15). Still supports EmDash 1.2 and later (peer range `>=1.2.0 <2.0.0`).
- `zod` is now `^4.6.7` instead of exactly 4.5.4. The plugin's code does not import it.

## 0.2.3 (2026-11-26)

### Changed

- **Light and dark defaults.** `RsvpForm` and `RsvpManage` follow the page's `color-scheme`: on a dark page their card, fields, buttons and messages use dark colours instead of the light ones. The light colours are unchanged.
- **Defaults no longer on `:root`.** `RsvpForm` set its default `--eventual-*` colours on the whole page, light only, so on a page that also shows Core 0.19.0's event pages (or any other component reading those variables) they replaced that component's own defaults and broke its dark mode. The defaults now sit on the two components. Variables you set on the page or any wrapper still win, as before.
- The cancel button on the manage page sets its own text colour, so it stays readable when `--eventual-on-primary` is dark.
- Language packs: pins `@vermeulen.solutions/eventual-locales` 0.1.12 (the same Registrations texts as 0.1.11).
- No changes to the plugin's behaviour (no permission, storage or route changes); only the site components' styles.

## 0.2.2 (2026-11-25)

### Fixed

- The settings page always shows the saved settings. Each sandbox isolate kept the settings for up to a minute, so on a site that runs more than one, a reload right after saving could show the old values and look as if the save had not worked. The page now reads them fresh (one extra host call when it opens), and refreshes the copy that registrations and emails use in that isolate.

### Documentation

- README: what stays behind when a site moves from the config to the Registry (registrations, places taken, reminders, settings, signing key), and when it is safe to move.

## 0.2.1 (2026-11-24)

### Fixed

- Works on EmDash 1.5, 1.6 and later 1.x sites again: 0.2.0 required exactly version 1.4.0 of EmDash's `@emdash-cms/blocks` package, which only the plugin's build needs. It is now a development dependency, as in Tickets. No code or permission changes.

## 0.2.0 (2026-11-24)

### Changed

- **One home for places, the waiting list and opening.** When the event collection has the capacity fields, the Registrations panel shows them read-only and points to the event form, also on an entry whose fields are still empty (EmDash leaves empty fields out of the entry's data, so the panel used to offer its own inputs there, and a value saved in them silently won). The panel keeps most places per person, approval, reply-to and the questions. A collection without the fields keeps the inputs.
- Values an older version saved in the panel for these settings are pointed out in a banner with **Use the event's fields**, which removes them. Saving the panel no longer keeps a stored copy that equals the event's field; a differing one stays until that button is used, so saving another setting never opens or closes registration.
- On pages and other content that is not an event collection, the Registrations panel says one neutral line instead of inviting the site's maintainers to add the collection. A collection with the capacity fields that is not listed yet still gets the pointer to Site setup.
- New permission `schema:read` (read-only): the panel reads the event collection's fields. Administrators approve the plugin again when they update.
- Language packs: pins `@vermeulen.solutions/eventual-locales` 0.1.11, which has the new texts in all 21 languages.

### Limits

- The panel is still offered on every collection: EmDash 1.5 can limit an editor panel only to collections fixed in the manifest, and the event collections are a setting of each site.
- Sidebar entries and the panel title stay English: EmDash 1.5 still takes them as plain strings from the manifest.

## 0.1.1 (2026-11-14)

### Changed

- Registry page: screenshots, installation and changelog tabs, and the source link to the public repository (github.com/Vermeulen-Solutions/eventual-rsvp-registrations). No code or permission changes.

## 0.1.0 (2026-11-14)

### Added

- Free registrations for single and recurring events, with per-event capacity. Seat counts use a compare-and-set ledger, so a place is never sold twice.
- **Registrations page:** requests waiting for a decision first, totals, upcoming events with places taken and their dates (single events too, in the site's default time zone when the event has none), busiest weekday and start slots, name or email search, and the registration list with actions. Choosing an event narrows only the list, with a notice and a way back; cancelled registrations are hidden until shown with a button. Events sold through Tickets are listed with a link to Tickets → Orders.
- **Door list page:** check in and undo, an arrivals count, name search, and printable HTML and CSV files. The files follow the event and date shown on the page and name the event. With no event chosen, it opens on today's or the next dated event and says so. The same files can be made from the Registrations page.
- **Dashboard widget "Recent registrations":** the five newest registrations with their event, date and status, and a link to Registrations.
- **Registration settings page:** the organiser's settings and personal-data deletion; the site builder's settings are folded under "Site setup".
- Registration questions as rows in the event panel: one small form per question (question of up to 400 characters, enough for consent wording; kind of answer in words; choices only for "Choice from a list"; must be answered), with save, remove and move up. A question keeps its id when it is renamed.
- Optional approval for each registration, with a decision window of 1–720 hours, approve and decline buttons, request and decision emails, and a background task that lapses unanswered requests.
- A first-in, first-out waiting list. Freed places are offered to the next person for 2 hours, claimed atomically, with a background sweep and round-robin promotion across events.
- Email reminders with a configurable lead time, sent at most once per confirmed attendee.
- A default time zone setting for events that have none (a collection without a `timezone` field, such as camps with only a start date-time): their times show in it instead of UTC. Empty keeps UTC. On the Registration settings page.
- Opt-in Cloudflare Turnstile on the booking form. When Turnstile is off and the visitor's IP is known, each keyed `ipHash` is limited to 10 bookings in 10 minutes.
- Personal-data retention (30–3650 days, default 365) with an hourly sweep, and erasure on request from the admin with live-registration protection.
- Delete guard: an event with upcoming or undated live registrations cannot be moved to the trash.
- Confirmation, waiting-list, offer and claim emails; an `.ics` calendar file per occurrence; an organiser reply-to address (site default and per-event override); and queued confirmation mail when the call budget leaves no room to send it inline.
- 21 languages: English, French, German, Dutch, Spanish, Italian, Portuguese (Portugal and Brazil), Polish, Czech, Swedish, Danish, Norwegian Bokmål, Finnish, Japanese, Simplified Chinese, Korean, Turkish, Ukrainian, Arabic and Hebrew, with right-to-left layout for Arabic and Hebrew, in the forms, emails, management pages and the admin, which follows the EmDash UI language. Admin and email translations are language packs downloaded from `cdn.jsdelivr.net` and checked against hashes built into the release; English is built in.
- The confirmation always offers a "Manage or cancel this registration" link to the same signed page as the email, even when no email is sent.
- Background tasks re-create themselves from the admin page and the public availability route.

### For site builders

- One npm package, `@vermeulen.solutions/eventual-attendance`, with the site components under `./astro`: `RsvpForm.astro` and `RsvpManage.astro`. The form's card width follows `--eventual-card-max-width`, so a page can let it fill its column; on dark sites the manage page's booking details use `--eventual-field-bg`.
- Three ways to install: npm sandboxed, npm native, and the EmDash registry once published. A registry install has an ID like `r_…`; the plugin page shows the exact paths to pass as `apiEndpoint` and `apiBase`.
- Settings on the Registration settings page: event collections, self-service page path, email language, reminder hours, retention days, reply-to and Turnstile keys. Capacity and the waiting-list switch live on the event form when the collection has those fields.
- The outbound hosts are `challenges.cloudflare.com` (only when Turnstile is on) and `cdn.jsdelivr.net` (language packs).
- The site components need `@vermeulen.solutions/eventual-locales`, installed with the package.
- `trust-contract.json` records capabilities, hosts, hooks, public routes and storage indexes; `npm test` fails when the build changes it.
- `npm run release:check` checks that the package is ready to publish, one line per step.

### Limits

- Tested on EmDash's runtime test host, in the local browser test site on Node, and run on Cloudflare (sandboxed under the Worker Loader) on a preview site. Its emails are not yet proven on a deployed site; payments and tickets are not part of this plugin.
- Roster exports and reconcile work in pages: about 700 rows per roster file and about 500 records per reconcile pass. The README's "Large events" section says what to do past those.
- Admin sidebar labels come from the English manifest, so they stay English in every admin language; the pages themselves are translated.
- Until a language pack has been downloaded (about five minutes after installing or updating), that language's emails and admin pages are in English.
- The forms need JavaScript (suite D14).
- A permanent delete of an entry that is already in the trash does not call the delete guard.
