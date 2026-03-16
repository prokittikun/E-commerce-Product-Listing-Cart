# E-commerce Product Listing & Cart

A frontend take-home project built with **Next.js App Router**, **TypeScript (strict mode)**, and **Tailwind CSS**.

The app allows users to browse a product catalog from Fake Store API, filter/search products in real time, manage a shopping cart, and export cart data using a nested-to-flat transformation utility.

## Tech Stack

- Next.js 16 (App Router)
- React 19 + Hooks
- TypeScript (strict)
- Tailwind CSS 4

## Features Implemented

### Core Requirements

- Product listing grid with card UI: image, name, category, price, add-to-cart button
- Responsive layout:
	- Mobile: 1 column
	- Tablet: 2 columns
	- Desktop: 3–4 columns
- Loading state with skeleton cards
- Cart drawer with:
	- Quantity controls (+ / -)
	- Remove item
	- Price per unit
	- Total price
	- Empty cart state
- Real-time search by product name
- Category filter (dynamic categories from API)
- Price range filter:
	- Under $50
	- $50–$200
	- Over $200

### Nice to Have

- Sticky header with cart item count badge
- Card hover animation
- Cart badge pulse animation on add
- Toast feedback on add/export actions
- Cart persistence with `localStorage`
- Filter state synced to URL query params (shareable links)

### Advanced/Bonus

- Sort options:
	- Relevance
	- Price low → high
	- Price high → low
	- Name A → Z
- Debounced search input (250ms)
- Lazy-loaded images via `next/image`

### Cart Summary Export

- Implemented `Export Cart (.json)` action from cart drawer
- Builds nested export object (`items`, `filters`, `metadata`)
- Flattens with reusable dot-notation utility in `lib/flatten.ts`
- Downloads flattened data as `.json`

## Project Structure

```text
app/
	globals.css
	layout.tsx
	page.tsx
components/
	cart-drawer.tsx
	filter-bar.tsx
	product-card.tsx
	shop-page.tsx
	skeleton-card.tsx
	toast.tsx
hooks/
	use-products.ts
data/
	products.json
lib/
	constants.ts
	flatten.ts
	types.ts
```

## Setup & Run

### 1) Install dependencies

```bash
npm install
```

### 2) Start development server

```bash
npm run dev
```

Open `http://localhost:3000`

### 3) Lint

```bash
npm run lint
```

### 4) Build

```bash
npm run build
```

## Assumptions

- Product and category data are fetched client-side from `https://fakestoreapi.com`.
- Cart is persisted per browser using `localStorage` only (no backend sync).
- URL params are the source for shareable filter state (`search`, `category`, `price`, `sort`).

## Technical Decisions & Trade-offs

- Kept state management in React hooks (`useState`, `useMemo`, `useEffect`) to stay aligned with assignment constraints (no Redux/Zustand).
- Used a single page-level container (`components/shop-page.tsx`) for cart/filter orchestration; extracted reusable UI pieces to keep component boundaries clean.
- Added `hooks/use-products.ts` to isolate product/category data fetching, loading, and error handling.
- Added debounced search to reduce unnecessary filtering and URL updates while typing.
- Kept skeleton loaders for API fetch loading states.
- Adjusted cart hydration strategy to avoid SSR/CSR mismatch by reading `localStorage` after mount.
- Implemented export as downloadable JSON for practical hand-off to external systems.

## Time Spent

Approx. **5 hours** total:

- Core listing/cart: ~2 hours
- Filters + URL/localStorage state: ~1.5 hours
- Polish + export utility: ~1 hour
- API integration + README: ~0.5 hour

## Validation Completed

- `npm run lint` ✅
- `npm run build` ✅
