# ClkMoment website (clkmoment.com)

Public static site for ClkMoment, served by GitHub Pages at https://clkmoment.com/ (CNAME). Pages: home, privacy, terms, support, delete-account, 404. Google Analytics loads only after consent (`consent.js`, set `GA_ID`). Waitlist form writes to Firestore `pilot_signups`.
Pilot sign-ups go to the `pilot_signups` collection in the ClkMoment Firebase project (add-only; read them in the Firebase console).

The Firebase web config in `index.html` is a public identifier, not a secret: access is controlled by Firestore security rules.
