## 0.2.4

Tested on EmDash 1.7.1. Number settings refuse decimals and negative numbers with a message naming the field, instead of silently using another value; a negative capacity no longer means no limit. No permission changes.

## 0.2.3

The registration form and the manage page follow light and dark pages, and their default colours no longer change other components on the page, such as Core's event pages. No permission changes.

## 0.2.2

Fixed: the settings page always shows the saved settings. On a site that runs the plugin more than once, a reload right after saving could show the old values for up to a minute. The README now says what stays behind when a site moves to the Registry. No permission changes.

## 0.2.1

Fixed: installs on EmDash 1.6 and later 1.x sites. Version 0.2.0 asked for one EmDash package at exactly version 1.4.0. No code or permission changes.

## 0.2.0

Places, the waiting list and opening registration now have one home: when your event type has those fields, you set them in the event form, and the Registrations panel only shows them, also while they are still empty. Settings an older version saved in the panel are pointed out, with a button to go back to the event's own fields. On pages and other content that are not events, the panel says one short line. New permission: Registrations reads the event type's fields (read-only), so you approve the plugin again when you update.

## 0.1.1

Registry page only: screenshots, installation and changelog tabs, and the source link to the public repository. No code or permission changes.

## 0.1.0

First release: places that never overbook, a waiting list that offers freed places by email, optional approval, registration questions, reminders, Turnstile spam protection, a self-service page for attendees, a door list for check-in, personal-data erasure, and 21 languages.

[Full changelog](https://github.com/Vermeulen-Solutions/eventual-rsvp-registrations/blob/main/CHANGELOG.md)
