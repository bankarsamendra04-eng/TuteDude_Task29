import { createContext, useContext, useEffect, useState } from 'react';
import { shoes } from '../data/shoes';

const CART_STORAGE_KEY = 'solevault_cart';

// Create the shared Cart Context
const CartContext = createContext(null);

// Build a quick lookup map from the catalog so restored items always have valid images
const catalogById = new Map(shoes.map((shoe) => [shoe.id, shoe]));

/**
 * Safely reads and validates saved cart items from Local Storage.
 * Returns an empty array if no valid data exists or if JSON is corrupted.
 */
function loadCartFromStorage() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const validItems = [];
    const seenIds = new Set();

    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      if (seenIds.has(item.id)) continue;

      const catalogShoe = catalogById.get(item.id);
      if (!catalogShoe) continue;

      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) continue;

      seenIds.add(item.id);
      validItems.push({
        id: catalogShoe.id,
        brand: catalogShoe.brand,
        name: catalogShoe.name,
        price: catalogShoe.price,
        image: catalogShoe.image,
        quantity,
      });
    }

    return validItems;
  } catch {
    return [];
  }
}

/**
 * Provides shared shopping cart state and actions to the entire application.
 * Synchronizes cart items (and never payment details) with Local Storage.
 */
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => loadCartFromStorage());

  useEffect(() => {
    try {
      const serializableCart = cartItems.map(({ id, brand, name, price, quantity }) => ({
        id,
        brand,
        name,
        price,
        quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serializableCart));
    } catch {
      // Ignore storage quota or privacy-mode errors so the app keeps working
    }
  }, [cartItems]);

  // Add a shoe to the cart or increment its quantity if already present
  function addToCart(shoe) {
    setCartItems((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === shoe.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === shoe.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...shoe, quantity: 1 }];
    });
  }

  // Increase quantity of an existing cart item by 1
  function increaseQuantity(shoeId) {
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === shoeId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  // Decrease quantity by 1 and remove the item when quantity reaches 0
  function decreaseQuantity(shoeId) {
    setCartItems((prevCart) =>
      prevCart
        .map((item) =>
          item.id === shoeId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Remove an item completely from the cart
  function removeFromCart(shoeId) {
    setCartItems((prevCart) => prevCart.filter((item) => item.id !== shoeId));
  }

  // Clear all items from the cart (called after a successful order)
  function clearCart() {
    setCartItems([]);
  }

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const value = {
    cartItems,
    totalItems,
    cartTotal,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/**
 * Custom hook to access the shared CartContext cleanly.
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
