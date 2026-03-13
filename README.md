# LUXORA SHOP

LUXORA SHOP is a premium front-end e-commerce concept built for portfolio presentation. The experience is original, fashion and sportswear inspired, fully responsive, and focused on clean UX from discovery to checkout.

## Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- React Router
- Zustand
- Sonner for toasts
- Local mocked data

## Features

- Premium responsive homepage with hero, categories and curated product sections
- Product catalog with search, filtering and sorting
- Product detail page with gallery, size selection, color selection and add-to-cart flow
- Persistent cart with quantity updates, removal and pricing summary
- Persistent wishlist stored in localStorage
- Checkout UI with polished form and payment method selection
- UI-only authentication page
- UI-only admin dashboard with KPIs, products and orders tables
- Clean empty states and custom 404 page

## Project Structure

- `src/components`: reusable UI and commerce components
- `src/pages`: route-level pages
- `src/data`: mocked products and admin data
- `src/hooks`: reusable page logic
- `src/store`: Zustand persistent store
- `src/types`: TypeScript models
- `src/utils`: helpers for filters, class names and currency formatting

## Getting Started

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Notes

- Product visuals are represented with elegant placeholder gradients for a polished V1 without external assets.
- Cart and wishlist are persisted in `localStorage`.
- The admin area is intentionally UI-only for this first version.
