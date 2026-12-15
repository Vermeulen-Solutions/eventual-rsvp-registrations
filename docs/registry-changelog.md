## 0.2.5

Tested on EmDash 1.8.0. Groups Registrations pages under the collapsible Eventual RSVP sidebar folder, masks the Turnstile secret key input in settings, logs Turnstile site-configuration errors, and includes the acting user ID when the delete guard blocks deletion. No permission or schema changes.

## 0.2.4

Tested on EmDash 1.7.1. Number settings refuse decimals and negative numbers with a message naming the field, instead of silently using another value; a negative capacity no longer means no limit. No permission changes.

## 0.2.0

Places, the waiting list and opening registration now have one home: when your event type has those fields, you set them in the event form, and the Registrations panel only shows them, also while they are still empty. New permission: Registrations reads the event type's fields (read-only), so you approve the plugin again when you update.

## Earlier releases

- **0.2.3:** registration form and manage page follow light and dark pages; defaults moved off `:root`.
- **0.2.2:** settings page reads fresh values per isolate; README documents moving to the Registry.
- **0.2.1:** works on EmDash 1.5 and 1.6+ without an exact `@emdash-cms/blocks` 1.4.0 pin.
- **0.1.1:** Registry listing screenshots, tabs and source link.
- **0.1.0:** initial release (seats, waitlist, approval, questions, reminders, Turnstile, door list, erasure, 21 languages).

[Full changelog](https://github.com/Vermeulen-Solutions/eventual-rsvp-registrations/blob/main/CHANGELOG.md)
