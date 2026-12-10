# ClkMoment private preview site

Static page for the ClkMoment pilot, served by GitHub Pages and hidden from search engines (`noindex`, `robots.txt`).
Pilot sign-ups go to the `pilot_signups` collection in the ClkMoment Firebase project (add-only; read them in the Firebase console).

The Firebase web config in `index.html` is a public identifier, not a secret: access is controlled by Firestore security rules.
