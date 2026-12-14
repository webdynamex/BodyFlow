# BodyFlow

Custom website and booking system for bodyflow.bg. Next.js App Router, TypeScript, Firebase Authentication and Firestore. This commit is the project foundation, not a production booking system.

## Run

Node.js 20.9+ (Node 24 recommended):

```sh
npm ci
cp .env.example .env.local
npm run dev
```

The public pages work without Firebase credentials. `/zapazi-chas` has an interactive monthly calendar, but no invented availability or reservation submission. `/admin` now has a server-verified administrator sign-in; the reservation dashboard stays disabled until the studio's schedules and booking rules are configured.

## Vercel

Import `webdynamex/BodyFlow`, choose **Next.js**, keep the root directory as the repository root and use the default build settings. Add environment variables in the Vercel dashboard. Do not select the old static HTML preset. The preview has `noindex` until launch.

## Firebase setup

1. Create a Firebase project owned by the studio; add a Web app.
2. Create Cloud Firestore in production mode. Choose a suitable EU region before creating the database.
3. Enable Authentication → Email/Password for staff access. Do not create public administrator registration.
4. Copy the Web app config into the `NEXT_PUBLIC_FIREBASE_*` variables in `.env.example`.
5. Put the Admin SDK service-account values into the server-only `FIREBASE_*` Vercel variables. Never commit a service-account JSON file or private key. Use a dedicated account with the minimum Firestore permissions needed.
6. Publish the contents of `firestore.rules`. Browser database access is denied; server routes will perform authorization and validation.
7. Add the final domain to Authentication's authorized domains and redeploy after setting environment variables.
8. Create the studio's staff account in Firebase Authentication and verify its email. In Firestore create `administrators/{UID}` with `active: true` and `role: "owner"`. Do not enable public sign-up.

Firebase SDK setup is lazy: missing credentials do not break a build. Setting credentials alone does not activate booking. Do not relax the database rules to enable the frontend.

## Next implementation

See `docs/booking-design.md`. Need confirmed therapist schedules, rooms, service variants/prices, buffers, cancellation terms and approval policy. Before production: transactional booking, abuse protection, email delivery, cancellation/reschedule flows, monitoring, privacy/terms, verified content and real media.

Photos currently reference the studio's existing Wix media. Move licensed originals into `public/` before retiring Wix. The text wordmark is provisional; replace it with the original logo. The initial catalogue contains only three fixed-price services from the earlier concept, pending studio confirmation. Other services and CMS editing are not implemented yet.

## Checks

```sh
npm run typecheck
npm run build
```
