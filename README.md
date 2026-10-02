# Woody — Furniture Store (React front end)

A furniture shop built by a team of five at ITI (Information Technology Institute): customers browse
and filter the catalogue, keep a wishlist, manage a cart and place orders, and admins manage products,
categories and orders from a dashboard. The UI works in English and Arabic (RTL) and in light and dark mode.

This repo is the React front end. The REST API it talks to lives in
[E-Commerce_NodeJs_Project](https://github.com/montaser-hub/E-Commerce_NodeJs_Project).

![Product catalogue with category filters](docs/screenshots/shop.webp)

| | |
|---|---|
| ![Landing page](docs/screenshots/landing.webp) | ![Product details](docs/screenshots/product.webp) |
| ![Cart and order summary](docs/screenshots/cart.webp) | ![Order history](docs/screenshots/orders.webp) |
| ![Admin: manage products](docs/screenshots/admin-products.webp) | ![Admin: manage orders](docs/screenshots/admin-orders.webp) |

## Features

- **Catalogue**: paginated product grid with category filters, search and a product details page.
- **Accounts**: register and sign in; the session is an httpOnly JWT cookie set by the API.
- **Cart and checkout**: quantities, order summary, cash on delivery or PayPal (sandbox).
- **Orders**: order history with status, cancel a pending order.
- **Wishlist**: save products and move them to the cart.
- **Admin dashboard**: create, edit and delete products and categories; mark orders delivered or cancel them.
- **English / Arabic** with right-to-left layout, and a **dark mode** toggle.

The dashboard's headline figures and the Analytics page are static placeholders; the Manage pages use live data.

## Tech stack

React 19 · React Router 7 · Redux Toolkit · Axios · Tailwind CSS 3 · Create React App

## Running locally

You need the API running first; see the
[API README](https://github.com/montaser-hub/E-Commerce_NodeJs_Project#running-locally). It seeds a demo
catalogue and the accounts below.

```bash
npm install
# Point the app at the API (defaults to http://localhost:3000):
echo "REACT_APP_API_BASE_URL=http://localhost:3000" > .env
PORT=3001 npm start
```

Open http://localhost:3001. The API allows requests from ports 3001, 3002 and 5000, plus the origin set in its
`FRONTEND` variable.

| Role | Email | Password |
|---|---|---|
| Admin | `admin@shop.test` | `Admin1234!` |
| Customer | `sara@shop.test` | `Customer1234!` |

These are local demo accounts created by the seed script.

## Project structure

```
src/
├── App.js                 Routes, including the protected and admin-only groups
├── App/
│   ├── Auth/              ProtectedRoute and AdminRoute (ask the API who is signed in)
│   ├── AxiosInstance/     Axios client: base URL, cookies, global loader
│   ├── Components/        Header, product cards, dashboard tables and forms
│   ├── Layout/            Store and dashboard layouts
│   ├── Pages/             Store pages and Admin/ pages
│   └── SharedElements/    Buttons, inputs, modals, alerts, dropdowns
├── Locals/                English and Arabic strings
└── ReduxToolkit/          Store: cart, wishlist, theme, language, search, loader
```

## Team

| Member | Main areas |
|---|---|
| [Montaser Ismail](https://github.com/montaser-hub) | Header and navigation, product listing and details, landing page, Redux store, route guards, wishlist; API: auth and users, filtering and pagination, wishlist |
| [Tarek Hamdy](https://github.com/tarekhamdy99) | Footer, product and wishlist cards, dashboard layout, translations; API: cart |
| [Anas Ali](https://github.com/anas-dev000) | Cart, checkout and order pages; API: orders and PayPal payments |
| [Mohamed Turki](https://github.com/MohamedTurki7) | Login and register forms, admin product, category and order management; API: categories |
| [Hager Ramadan](https://github.com/hageramadan) | API: products |

## Fixes after the course

Done when preparing the project for this portfolio, with the API's fixes listed in its README:

- Customer pages were not actually protected: the `ProtectRoute` element wrapped no routes, and several routes
  were declared twice. Cart, wishlist, orders, checkout, home and product details now sit behind it.
- Pressing Enter on the login form did nothing (the button was not a submit button).
- The register button could be clicked again while a signup was in flight.
- Product cards had a fixed width and spilled out of the grid on wide screens.
- The landing page's Bedroom image path had the wrong case and failed to load on Linux hosts.
- An empty wishlist showed a "Failed to load wishlist" error instead of the empty state.
- Hardcoded development tokens were removed from the code before the course ended; the ones still in the
  git history expired in October 2025 and cannot be used.
- The order confirmation page always waited 10 seconds and loaded the order twice; cash orders now show at once
  (the wait is kept only after a PayPal redirect). It also showed a "-$10.00" discount that was never applied.
- The route guards unmounted the page under them whenever any request was in flight, which put pages that show
  the loader on mount (order confirmation) into a reload loop once they were protected.
- Removed the unused Create React App placeholder test, which failed.

## Known gaps

- PayPal card payment needs sandbox credentials and was not re-tested: the `PaymentSuccess` page is not routed,
  and the cancel call has no matching API route. Cash on delivery works end to end.
- The cart badge keeps its old count after an order is placed, until the page reloads.
