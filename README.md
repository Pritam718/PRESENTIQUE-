# PRESENTIQUE™ — Personalized Gifting E-Commerce Storefront

A responsive, modern React 19 + TypeScript + Tailwind CSS v4 storefront for **PRESENTIQUE™** (*Gifts • Prints • More — Present More Happiness*).

- **Studio Address:** Mahavir Enclave Gali No 7, Delhi 110045
- **Contact Email:** hellopresentique@gmail.com

## Features Implemented
- **Editorial Storefront (`/`):** Opening-time welcome offer pop-up (`PRESENT10`), real-photo hero showcase, trending products section, category & occasion discovery, custom solutions spotlight, embedded consultation lead form, and footer.
- **Filterable Catalog (`/shop`):** Live keyword search, category & occasion filters, budget slider, sort controls, and mobile filter drawer.
- **Product Personalization Studio (`/shop/:slug`):** Variant selection, custom text/engraving input, photo/logo upload preview, ribbon gift wrap + card message, PIN-code delivery estimator, specs, and customer reviews.
- **Custom Solutions Studio (`/custom-solutions`):** Interactive request builder for personal hampers, corporate logo kits, and wedding return favors with live brief summary, ticket generation (`PRQ-CUST-...`), and email/clipboard export.
- **Full Checkout Flow (`/cart`, `/checkout`, `/order-confirmation/:orderId`):** Slide-over gift bag drawer, promo codes (`PRESENT10`, `HAPPY15`), 3-step checkout (contact, delivery with price-hidden gift slip option, payment selector), and printable confirmation receipt.
- **Zero-404 Store Pages:** `/collections`, `/wishlist`, `/about`, `/contact`, `/shipping-returns`, `/privacy-policy`, and `/terms`.
- **Native Mobile & Desktop UX:** Sticky header, slide-over mobile menu, and fixed mobile bottom navigation bar.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
```

Configured with `vercel.json` SPA rewrites so all React Router routes resolve cleanly on Vercel.
