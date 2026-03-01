# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

GeeksCart is a course e-commerce SPA built with React 19, Vite 7, Redux Toolkit, React Router v7, and Tailwind CSS v4. It fetches course data from a mock API and lets users browse courses, view details, and manage a cart. The wishlist feature is partially stubbed out.

## Commands

- **Dev server:** `npm run dev`
- **Production build:** `npm run build`
- **Lint:** `npm run lint`
- **Preview production build:** `npm run preview`

There is no test framework configured.

## Architecture

### Entry Point & Routing

`src/main.jsx` mounts the app inside `BrowserRouter` and a Redux `Provider`. `src/App.jsx` defines all routes:

- `/` → Home (course grid)
- `/course/:id` → Course detail page
- `/cart` → Shopping cart
- `/wishlist` → Wishlist (partially implemented)

### State Management

A single Redux Toolkit slice (`src/Store/appSlice.jsx`) manages all app state:

- `courses` (array) — populated once from the mock API
- `cart` (object keyed by course id) — supports `addToCart` / `removeFromCart`
- `wishlist` (object) — defined in initial state but no reducers wired yet

The store is configured in `src/Store/store.jsx` with one reducer (`app`).

### Custom Hooks (`src/Hooks.jsx`)

- `useGetCourseData()` — fetches courses from `https://mocki.io/v1/4817fde2-247c-4695-9a85-3913874ded08` on first call, caches in Redux, and returns the course array.
- `useIsProductInCart(id)` — checks if a course id exists in `cart`.

Components and screens consume these hooks rather than dispatching fetch actions directly.

### Styling

Tailwind CSS v4 is used via the `@tailwindcss/vite` plugin. `src/index.css` contains only `@import "tailwindcss"`. All styling is done with Tailwind utility classes inline. Icons come from `lucide-react`.

## Conventions

- File extensions are `.jsx` (no TypeScript).
- Screen-level components live in `src/Screen/`, reusable UI components in `src/Components/`.
- The cart stores full course objects (keyed by `id`), not just references.
- Course IDs from the URL (`useParams`) are compared with `==` (loose equality) against API data, so IDs may be numeric in the API but string from the router.
