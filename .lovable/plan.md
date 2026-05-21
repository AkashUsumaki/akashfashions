
# Akash Fashions — Phase 1 Plan

Premium men's fashion storefront with a Louis-Vuitton-inspired luxury aesthetic. This phase ships a polished, fully browsable storefront with a generated demo catalog. Auth, checkout/payments, orders, reviews, and the admin dashboard land in later phases (outlined at the end).

## Stack note
- Frontend: TanStack Start (React 19) + Tailwind v4 + Framer Motion
- Backend (later phases): Lovable Cloud (Postgres + Auth + Storage + server functions). Not MERN — same capabilities, no external setup.
- Payments (Phase 3): Lovable's built-in Stripe.

## Design direction
- **Aesthetic**: Louis-Vuitton-inspired editorial luxury, Apple-clean spacing, generous whitespace, restrained motion.
- **Palette** (oklch tokens in `src/styles.css`):
  - Royal Blue `#1E3A8A` → primary
  - Deep Navy `#0A1733` → primary-dark / dark surface
  - Off-White `#FAFAF7` → background
  - Black `#0A0A0A` → foreground accents
  - Soft platinum `#E8E6DE` → muted borders
- **Typography**: Display = `Cormorant Garamond` (serif, editorial). Body = `Inter`. Eyebrows in tracked uppercase.
- **Motion**: Framer Motion — slow fade-up section reveals, image parallax on hero, subtle hover lifts on cards, image crossfade on product cards.
- **Effects**: subtle glassmorphism on sticky navbar after scroll, soft shadows, sharp corners (radius 2–4px max — luxury feel, no pill buttons).

## Pages (separate routes — each with its own SEO `head()`)

```text
/                 Home (hero, featured, new arrivals, categories,
                  trending, flash sale, brand story, gallery, newsletter)
/shop             All products, filter/sort sidebar
/category/$slug   Single category (T-Shirts, Shirts, Hoodies, Jackets,
                  Jeans, Shoes, Watches, Sunglasses, Caps, Accessories)
/product/$slug    Product detail with image zoom, size guide drawer,
                  recommended + recently viewed
/search           Search results page (live suggestions in navbar)
/wishlist         Wishlist (local storage in Phase 1)
/cart             Cart (local storage in Phase 1)
/about            Brand story
/contact          Contact + WhatsApp CTA
```

## Homepage section order
1. Sticky transparent → glass navbar (logo, nav, search icon, wishlist, cart, theme toggle)
2. Hero — full-bleed editorial banner, large serif headline, parallax image, dual CTA
3. Featured Products — 4-up grid, hover image swap
4. New Arrivals — horizontal scroll rail
5. Categories — large image tiles with category names overlaid
6. Trending Collections — magazine-style 2-column asymmetric layout
7. Flash Sale — countdown timer, 3 highlighted products
8. Brand Story — split image/text, serif quote
9. Instagram-style Gallery — masonry, 9 tiles
10. Customer Testimonials — quote carousel
11. Newsletter — minimal centered form
12. Footer — 4 columns (Shop, Help, Brand, Social) + WhatsApp floating button

## Core Phase 1 features
- Responsive mobile-first layout (mobile drawer nav, bottom-safe cart bar)
- Light + Dark mode toggle (Dark = navy/black luxury feel)
- Product cards: image, hover image swap, name, price, wishlist heart
- Product detail: image gallery + zoom on hover, size selector, qty, add-to-cart, add-to-wishlist, size guide drawer, recommended, recently viewed
- Search bar with live suggestions (client-side filter against catalog)
- Filter + sort on /shop and /category (price range, size, color, category, sort by newest/price)
- Cart and wishlist persisted in `localStorage` (will migrate to DB in Phase 2)
- Quick-view modal from product cards
- WhatsApp floating support button
- SEO: per-route `head()` with unique title/description/og tags

## Demo catalog
- ~40 products across the 10 categories
- AI-generated fashion imagery (1 hero per product + 1 alt) saved under `src/assets/products/`
- Categories also get hero tile images
- Catalog stored as a typed TS module in `src/data/catalog.ts` for Phase 1; trivial to swap for Supabase queries in Phase 2

## Technical details

**Routing**: TanStack file-based routes under `src/routes/` (one file per page above). No hash-anchor nav.

**Design tokens** (`src/styles.css`):
- Define `--background`, `--foreground`, `--primary` (royal blue), `--primary-dark` (deep navy), `--accent` (platinum), `--muted`, `--border`, `--radius` (4px), gradients `--gradient-hero`, shadow tokens `--shadow-soft`, `--shadow-elevated`.
- Light + dark variants. Components use semantic tokens only — no raw color classes.

**State**:
- `useCart` and `useWishlist` hooks backed by `localStorage` with a small Zustand-like context.
- `useRecentlyViewed` hook (last 8, localStorage).
- `useTheme` for light/dark toggle (persisted).

**Components** (`src/components/`):
- `layout/`: Navbar, Footer, MobileNav, WhatsAppButton, ThemeToggle
- `product/`: ProductCard, ProductGrid, ProductGallery, ProductZoom, QuickViewDialog, SizeGuideDrawer, FilterSidebar, SortMenu
- `home/`: Hero, FeaturedProducts, NewArrivals, CategoryTiles, TrendingCollections, FlashSale, BrandStory, InstagramGallery, Testimonials, NewsletterCTA
- `ui/`: existing shadcn primitives

**Animation**: Framer Motion `motion.div` with viewport-triggered fade-ups; navbar uses scroll-based opacity; product card uses `whileHover` for lift + image swap.

**Images**: Generated via image tool, saved to `src/assets/`, imported as ES modules.

**No backend in Phase 1**: skip enabling Lovable Cloud until Phase 2 to keep the build focused.

## Out of scope this phase (planned for later)
- **Phase 2**: Enable Lovable Cloud. Auth (email + Google via Lovable broker). Profiles table. Migrate cart/wishlist to DB. Reviews + ratings system. Recently viewed synced server-side.
- **Phase 3**: Stripe (Lovable built-in) checkout, orders table, order tracking, coupons.
- **Phase 4**: Admin dashboard (product CRUD, orders, users, sales analytics, inventory, coupons) gated behind a `user_roles` table with `has_role()` security-definer function.
- **Phase 5**: Email (order confirmations via Lovable Email), Instagram API for real gallery, SEO sitemap.

## Deliverable for Phase 1
A pixel-polished, fully responsive luxury storefront the user can click through end-to-end with a realistic catalog — ready to demo, ready to layer auth + checkout on top.
