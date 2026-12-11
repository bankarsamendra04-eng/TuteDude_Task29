# SoleVault — Multi-Brand Shoe Store (Context API & Payment Checkout)

An online shoe-shopping web application built with React and Vite, extended with **React Context API** for shared shopping cart state, **Local Storage** cart persistence, and a dedicated **Payment Page** supporting **Credit Card** and **Cash on Delivery** checkout simulation.

## Main Features

- **Multi-Brand Shoe Catalog**: Displays 10 shoes across 9 brands (`UrbanStep`, `MACTREE`, `Campus`, `U.S. POLO ASSN.`, `ASIAN`, `Adidas`, `Puma`, `New Balance`, and `ASICS`) with product images and prices.
- **Shared Cart via React Context API**: `CartProvider` in `src/context/CartContext.jsx` manages cart items, quantities, subtotals, totals, and clearing the cart across all components without prop drilling.
- **Shopping Cart Controls**: Add items, increment/decrement quantities (automatically removing items when quantity reaches 0), explicitly remove items, view dynamic item subtotals and total, and click **Proceed to Payment** (disabled when the cart is empty).
- **Local Storage Persistence**: Automatically saves and restores cart items under the `solevault_cart` key, validating stored data against the catalog and ignoring corrupted entries. Sensitive payment details are never stored.
- **Dedicated Payment Page**:
  - Displays the live cart items, quantities, subtotals, and order total from `CartContext`.
  - Includes a **Continue Shopping** button to return to the store and modify the cart without losing items.
  - Supports **Credit Card** (with client-side validation for cardholder name, 16-digit card number, `MM/YY` expiry date, and 3–4 digit CVV) and **Cash on Delivery**.
  - Displays a safe, locally simulated **Order Confirmation** with a generated order reference and clears the cart only after a valid order submission.
- **Responsive Design**: Adapts cleanly across desktop (`1440px`), tablet (`768px`), and mobile (`375px`) viewports.

## Context API Implementation Overview

- `src/context/CartContext.jsx` creates `CartContext` via `createContext(null)` and exports `CartProvider` and the `useCart()` hook.
- `src/main.jsx` wraps `<App />` inside `<CartProvider>` so `Navbar`, `ShoeCard`, `Cart`, and `PaymentPage` all read and update the same cart state.
- `CartProvider` exposes:
  - `cartItems`, `totalItems`, `cartTotal`
  - `addToCart(shoe)`, `increaseQuantity(shoeId)`, `decreaseQuantity(shoeId)`, `removeFromCart(shoeId)`, `clearCart()`

## Technologies Used

- React 19
- Vite 6
- CSS3 (custom responsive grid and flexbox layout)
- Browser Local Storage API

## Project Folder Structure

```text
Task 29/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── App.css
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── assets/
    │   └── shoes/
    ├── components/
    │   ├── Cart.jsx
    │   ├── Navbar.jsx
    │   ├── ShoeCard.jsx
    │   └── ShoeList.jsx
    ├── context/
    │   └── CartContext.jsx
    ├── data/
    │   └── shoes.js
    └── pages/
        └── PaymentPage.jsx
```

## Installation & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run the linter:
   ```bash
   npm run lint
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Implementation & Design Decisions

- **Catalog-backed Local Storage hydration**: When restoring `solevault_cart` from `localStorage`, `CartContext` validates each entry's `id` and `quantity` against `src/data/shoes.js` so broken/stale image paths or corrupted JSON cannot break the UI.
- **Safe Payment Simulation**: Credit card inputs live strictly in local component state inside `PaymentPage.jsx`, are cleared immediately upon submission, and are never persisted to `localStorage`, `sessionStorage`, or `CartContext`.
- **Consistent Visual Identity**: The payment summary, method selector, form controls, and confirmation card reuse the existing SoleVault palette (`#f5f5f3` background, `#ffffff` bordered cards, `#181818` primary actions).
