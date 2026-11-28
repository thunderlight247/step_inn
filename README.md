# Step Inn Shopping Center — Website

Storefront and WhatsApp ordering site for **Step Inn (Step Inn Shopping Center)**, a family grocery and retail store opposite Presby Park, Dormaa Ahenkro, Ghana.

Built on the architecture of [Lucasdota/GrocerGo](https://github.com/Lucasdota/GrocerGo): Next.js App Router, Tailwind CSS (GrocerGo's desktop-first max-width breakpoints), Framer Motion, Material UI, a context provider, and a Local Storage cart drawer. On top of that it uses Lenis smooth scrolling, GSAP ScrollTrigger reveals, a Vanta NET hero background and a React Bits-style BlurText headline.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Optional: create `.env.local` with your production URL so canonical links, Open Graph tags and JSON-LD use absolute URLs:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Before going live

| What | Where |
|---|---|
| **Prices and products.** They're sample values in GHS. | `src/data/products.ts` |
| **Map embed.** It searches "Step Inn Shopping Center, Dormaa Ahenkro". Replace it with the Maps "Embed a map" URL for an exact pin. | `src/data/business.ts` → `mapEmbedUrl` |
| **Order WhatsApp number.** It's currently +233 24 192 4721. | `src/data/business.ts` → `whatsapp` |

## Features

- **Live Open/Closed status.** Calculated in Africa/Accra time from the store's hours (Mon–Sat 7 AM–10 PM, Sun 12–10 PM), whatever the visitor's timezone.
- **Seven departments** with filter pills, comma-separated search (`rice, oil`), sorting, and discount badges on clearance items.
- **Persistent cart.** Uses Local Storage and stays in sync across tabs. Quantity steppers on both cards and the drawer.
- **Checkout.** Choose the fulfilment method (in-store pickup / local delivery / no-contact) and payment method (cash or NFC on delivery / Mobile Money), then enter name, phone and a delivery landmark. Phone numbers are checked against Ghana formats. **Send Order via WhatsApp** opens `wa.me` with the itemised order already filled in. **Call to Order** is the fallback.
- **SEO.** Next.js Metadata, Open Graph, and `GroceryStore`/`LocalBusiness` JSON-LD (address, phones, hours, 4.1★ from 91 reviews, `hasMap`).
- **Accessibility.** Visible focus states, ESC-to-close drawers with focus trapping, live regions, a skip link, and `prefers-reduced-motion` respected by Lenis, GSAP, Vanta and Framer Motion.

## Images

- `public/images/store/`: photos of the Step Inn storefront and interior.
- `public/images/products/`: grocery and household cut-outs taken from the GrocerGo repository (MIT, per its README).
- Other products load from Unsplash. If a remote image fails, the card shows a neutral department icon instead of a broken image.

## Project structure

```
src/
├── app/            layout (metadata + JSON-LD), page, globals.css, icon, 404
├── components/
│   ├── navbar/     Navbar, MiniNavbar, StoreStatus, SearchBar, Links, MobileDrawer
│   │   └── Cart/   Cart, CartDrawer, DrawerItems, Checkout
│   ├── homepage/   Hero, ServiceStrip, Sections, CategoryFilter, ProductGrid, ProductCard, LocationSection
│   ├── footer/     Footer
│   ├── shared/     SmoothScroll, BlurText, VantaBackground, ProductImage, Portal, popups…
│   └── seo/        LocalBusinessSchema
├── context/        AppContext (cart, filters, checkout prefs → Local Storage)
├── data/           business.ts, products.ts
├── hooks/          useStoreStatus
├── lib/            format (₵), storeHours, whatsapp, schema
└── types/          vanta.d.ts
```
