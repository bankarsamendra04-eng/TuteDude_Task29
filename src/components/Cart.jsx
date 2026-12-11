import { useCart } from '../context/CartContext';

/**
 * Displays the shopping cart on the right side of the desktop layout,
 * including item subtotals, quantity controls, item removal, dynamic total,
 * and the Proceed to Payment button.
 */
function Cart({ onProceedToPayment }) {
  const {
    cartItems,
    totalItems,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const isEmpty = cartItems.length === 0;

  return (
    <aside className="cart-section" aria-label="Shopping Cart">
      <div className="section-header">
        <h2>Cart</h2>
        <span className="item-count">
          {totalItems} {totalItems === 1 ? 'item' : 'items'}
        </span>
      </div>

      {isEmpty ? (
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <p className="cart-empty-hint">
            Select any shoe to add it to your cart.
          </p>
        </div>
      ) : (
        <ul className="cart-list">
          {cartItems.map((item) => {
            const subtotal = item.price * item.quantity;

            return (
              <li key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={`${item.brand} ${item.name}`}
                  className="cart-item-img"
                />

                <div className="cart-item-details">
                  <span className="cart-item-brand">{item.brand}</span>
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>

                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => decreaseQuantity(item.id)}
                      aria-label={`Decrease quantity of ${item.brand} ${item.name}`}
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => increaseQuantity(item.id)}
                      aria-label={`Increase quantity of ${item.brand} ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item-subtotal">${subtotal.toFixed(2)}</p>
                  <button
                    type="button"
                    className="remove-item-btn"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.brand} ${item.name} from cart`}
                  >
                    Remove
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="cart-total-row">
        <span>Total</span>
        <span className="cart-total-amount">${cartTotal.toFixed(2)}</span>
      </div>

      <button
        type="button"
        className="proceed-payment-btn"
        disabled={isEmpty}
        onClick={onProceedToPayment}
      >
        Proceed to Payment
      </button>
    </aside>
  );
}

export default Cart;
