# AAA Mart

The AAA Mart online shop: React + Vite, with Netlify Functions and a Postgres database behind it.

## Before going live

1. **Email.** In the Google account that should send order emails, turn on 2-Step Verification, then create an [App password](https://myaccount.google.com/apppasswords).
2. **Netlify.** Import this repository. Build settings come from `netlify.toml`, and the database is created on the first deploy (it needs a credit-based Netlify plan; otherwise set `DATABASE_URL` to any Postgres and run the SQL in `netlify/database/migrations` there).
3. **Settings.** Add the variables listed in `.env.example` under *Project configuration > Environment variables*, then redeploy.
4. **Shop details.** Fill in `src/shared/config/store.ts`: social links, WhatsApp number, delivery fee. The follow discount appears once a social link is set.
5. Place a test order and check that the email arrives.

## Everyday changes

| To change | Edit |
| --- | --- |
| Products and prices | `src/features/catalog/data/products.ts` |
| Product photos | Save as `src/assets/products/<CODE>.webp` (or `.jpg`, `.png`), e.g. `AM-001.webp` (square works best) |
| Discounts, delivery fee, social links | `src/shared/config/store.ts` |
| Bank details | `BANK_DETAILS` on Netlify |

Never put supplier costs or passwords in this repository.

## How orders work

- The server works out every price and discount itself, saves the order, then emails the shop.
- If an email fails, the order is still saved and the email is retried every 15 minutes.
- New customers get 15% off their first order, once per account and phone number. Following the social pages adds 15%. Social networks don't let a shop check followers automatically, so the order email shows the customer's username to check before confirming.

## Folders

```
src/
  app/         routes, header, footer
  features/    home, catalog, cart, checkout, offers, auth, account
  shared/      settings, helpers and UI used by several features
server/        backend code, also grouped by feature
netlify/       function entry points and database migrations
tests/
```

## Run it locally

```bash
npm install
npm run dev
```

With the dev server running, create the local database tables once:

```bash
npx netlify-cli database migrations apply
```

`npm test` runs the tests and `npm run build` makes the production build.
