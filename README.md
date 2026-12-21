# Kotish Biotech storefront

Next.js App Router storefront for Kotish Biotech and Ayutics Derma. The original page URLs and packaging artwork are retained.

## Run locally

Use Node.js 20.9 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run typecheck` for code checks. Use `npm run build` and `npm start` to verify the production build.

## Project structure

- `src/app` contains routes, page metadata, the site layout and global styles. The shared `[slug]` route renders all product detail pages.
- `src/components/site` and `src/components/ui` contain shared navigation, page headings, dialogs and icons.
- `src/features/catalogue` contains the typed catalogue, product data, filters, product cards and gallery.
- `src/features/order` contains the cart and order-request flow. Cart entries contain a product slug, variant ID and pack quantity.
- `src/features/enquiries` contains contact fields, contact and careers forms, and message review.
- `src/features/marketing` contains home sections, stories and FAQs.
- `public/assets` contains local product images, editorial images and font files.

## Frontend order flow

Customers add packs to their cart, adjust quantities and review an order request. They can send the draft via WhatsApp or email. Cart selections persist in the browser. Contact details and CVs are held in the current form until the visitor opens their chosen app. Prices, availability, supply requirements and delivery are confirmed by Kotish.

## Backend handoff

1. Replace the local catalogue data source with a backend-backed catalogue. Map each current variant ID to a product variant or SKU and keep already published product slugs stable. Update the route’s static generation strategy when the backend can publish new products.
2. Submit variant IDs and quantities to a server-side order endpoint. Have the server validate sale eligibility, stock, pricing in paise and delivery charges before creating a Razorpay order.
3. Use the server-created payment order to open Razorpay Checkout. Verify payment on the server and process webhook events idempotently before marking an order paid.
4. If Shiprocket is added, create shipments server-side for orders approved for fulfilment. Return tracking status through the order API. Keep payment and shipping credentials on the server.
5. Review the product label information, supply rules, privacy notice and terms before launching paid checkout.

The inherited packaging spelling is Nerviha-LC and its original URL remains `/nerivah-lc-tablets/`. Inter Tight is supplied under the SIL Open Font License in `public/assets/OFL.txt`.

