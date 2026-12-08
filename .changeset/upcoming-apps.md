---
'@igstack/app-catalog-backend-core': minor
'@igstack/app-catalog-frontend-core': minor
---

A resource can be marked `upcoming: { comment }` while it is announced but not live yet. Its card shows an "Upcoming" pill and offers no link to `appUrl`: the launch button is hidden, and the detail card shows the name as plain text with a "Not live yet" notice carrying the comment. Remove the field once the app answers.

- Schema: a new nullable `upcoming` Json column on `DbResource`; `prisma db push` is additive.
