import { useState } from 'react';
import { useCart } from '../context/CartContext';

const INITIAL_CARD_FORM = {
  cardholderName: '',
  cardNumber: '',
  expiryDate: '',
  cvv: '',
};

/**
 * Formats a raw card number string into groups of 4 digits (max 16 digits).
 */
function formatCardNumber(value) {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

/**
 * Formats a raw expiry string into MM/YY.
 */
function formatExpiryDate(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) {
    return digits;
  }
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

/**
 * Validates credit card fields and returns an object of field errors.
 */
function validateCardForm(form) {
  const errors = {};
  const trimmedName = form.cardholderName.trim();
  const cardDigits = form.cardNumber.replace(/\s+/g, '');
  const cvvDigits = form.cvv.trim();

  if (!trimmedName) {
    errors.cardholderName = 'Cardholder name is required.';
  } else if (trimmedName.length < 2 || !/^[a-zA-Z\s.'-]+$/.test(trimmedName)) {
    errors.cardholderName = 'Enter a valid cardholder name.';
  }

  if (!cardDigits) {
    errors.cardNumber = 'Card number is required.';
  } else if (!/^\d{16}$/.test(cardDigits)) {
    errors.cardNumber = 'Card number must be 16 digits.';
  }

  if (!form.expiryDate.trim()) {
    errors.expiryDate = 'Expiry date is required.';
  } else {
    const match = /^(\d{2})\/(\d{2})$/.exec(form.expiryDate.trim());
    if (!match) {
      errors.expiryDate = 'Use MM/YY format.';
    } else {
      const month = Number(match[1]);
      const year = 2000 + Number(match[2]);
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth() + 1;

      if (month < 1 || month > 12) {
        errors.expiryDate = 'Enter a valid month (01–12).';
      } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
        errors.expiryDate = 'This card has expired.';
      }
    }
  }

  if (!cvvDigits) {
    errors.cvv = 'CVV is required.';
  } else if (!/^\d{3,4}$/.test(cvvDigits)) {
    errors.cvv = 'CVV must be 3 or 4 digits.';
  }

  return errors;
}

/**
 * Generates a local demonstration order reference number.
 */
function generateOrderReference() {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const timeSuffix = String(Date.now()).slice(-4);
  return `SV-${randomCode}-${timeSuffix}`;
}

/**
 * Dedicated Payment page that reads cart items from CartContext,
 * supports Credit Card and Cash on Delivery, and handles simulated checkout.
 */
function PaymentPage({ onContinueShopping }) {
  const { cartItems, totalItems, cartTotal, clearCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [cardForm, setCardForm] = useState(INITIAL_CARD_FORM);
  const [errors, setErrors] = useState({});
  const [placedOrder, setPlacedOrder] = useState(null);

  function handleFieldChange(field, value) {
    let formattedValue = value;
    if (field === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (field === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    } else if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }

    setCardForm((prev) => ({ ...prev, [field]: formattedValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handlePaymentMethodChange(method) {
    setPaymentMethod(method);
    setErrors({});
  }

  function handlePlaceOrder(event) {
    event.preventDefault();

    if (cartItems.length === 0) {
      return;
    }

    if (paymentMethod === 'credit-card') {
      const validationErrors = validateCardForm(cardForm);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
    }

    // Capture a safe order snapshot without storing any sensitive card data
    const orderSnapshot = {
      orderId: generateOrderReference(),
      methodLabel:
        paymentMethod === 'credit-card' ? 'Credit Card' : 'Cash on Delivery',
      items: cartItems.map((item) => ({
        id: item.id,
        brand: item.brand,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      totalItems,
      totalAmount: cartTotal,
    };

    // Clear sensitive form inputs and clear shared cart after successful order
    setCardForm(INITIAL_CARD_FORM);
    setErrors({});
    clearCart();
    setPlacedOrder(orderSnapshot);
  }

  if (placedOrder) {
    return (
      <section className="payment-confirmation-card" aria-label="Order Confirmation">
        <div className="confirmation-badge" aria-hidden="true">
          ✓
        </div>
        <h1 className="payment-title">Order Confirmed</h1>
        <p className="confirmation-subtitle">
          Your demonstration order has been placed successfully. No real payment
          was processed.
        </p>

        <div className="confirmation-meta">
          <div>
            <span className="meta-label">Order Reference</span>
            <strong className="meta-value">{placedOrder.orderId}</strong>
          </div>
          <div>
            <span className="meta-label">Payment Method</span>
            <strong className="meta-value">{placedOrder.methodLabel}</strong>
          </div>
          <div>
            <span className="meta-label">Total Paid</span>
            <strong className="meta-value">
              ${placedOrder.totalAmount.toFixed(2)}
            </strong>
          </div>
        </div>

        <div className="confirmation-items">
          <h2>Order Summary ({placedOrder.totalItems} {placedOrder.totalItems === 1 ? 'item' : 'items'})</h2>
          <ul className="summary-list">
            {placedOrder.items.map((item) => (
              <li key={item.id} className="summary-row">
                <span>
                  {item.brand} {item.name} × {item.quantity}
                </span>
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className="continue-shopping-btn primary-action"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="payment-empty-card" aria-label="Empty Cart Checkout">
        <h1 className="payment-title">Your Cart is Empty</h1>
        <p className="payment-subtitle">
          Add shoes to your cart before proceeding to payment.
        </p>
        <button
          type="button"
          className="continue-shopping-btn primary-action"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
      </section>
    );
  }

  return (
    <section className="payment-page" aria-label="Payment Checkout">
      <div className="payment-header">
        <div>
          <h1 className="payment-title">Checkout &amp; Payment</h1>
          <p className="payment-subtitle">
            Review your items and choose a payment method to complete your order.
          </p>
        </div>

        <button
          type="button"
          className="continue-shopping-btn"
          onClick={onContinueShopping}
        >
          ← Continue Shopping
        </button>
      </div>

      <div className="payment-layout">
        <div className="payment-summary-card">
          <div className="section-header">
            <h2>Order Summary</h2>
            <span className="item-count">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </span>
          </div>

          <ul className="payment-cart-list">
            {cartItems.map((item) => {
              const subtotal = item.price * item.quantity;

              return (
                <li key={item.id} className="payment-cart-item">
                  <img
                    src={item.image}
                    alt={`${item.brand} ${item.name}`}
                    className="payment-item-img"
                  />

                  <div className="payment-item-details">
                    <span className="cart-item-brand">{item.brand}</span>
                    <h3 className="payment-item-name">{item.name}</h3>
                    <p className="cart-item-price">
                      ${item.price.toFixed(2)} × {item.quantity}
                    </p>
                  </div>

                  <p className="payment-item-subtotal">
                    ${subtotal.toFixed(2)}
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="cart-total-row">
            <span>Order Total</span>
            <span className="cart-total-amount">${cartTotal.toFixed(2)}</span>
          </div>
        </div>

        <form
          className="payment-form-card"
          onSubmit={handlePlaceOrder}
          noValidate
        >
          <h2>Payment Method</h2>

          <div
            className="payment-method-options"
            role="radiogroup"
            aria-label="Select Payment Method"
          >
            <label
              className={`method-option ${
                paymentMethod === 'credit-card' ? 'is-selected' : ''
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="credit-card"
                checked={paymentMethod === 'credit-card'}
                onChange={() => handlePaymentMethodChange('credit-card')}
              />
              <span>Credit Card</span>
            </label>

            <label
              className={`method-option ${
                paymentMethod === 'cash-on-delivery' ? 'is-selected' : ''
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="cash-on-delivery"
                checked={paymentMethod === 'cash-on-delivery'}
                onChange={() => handlePaymentMethodChange('cash-on-delivery')}
              />
              <span>Cash on Delivery</span>
            </label>
          </div>

          {paymentMethod === 'credit-card' ? (
            <div className="card-form-fields">
              <div className="form-field">
                <label htmlFor="cardholderName">Cardholder Name</label>
                <input
                  id="cardholderName"
                  name="cardholderName"
                  type="text"
                  autoComplete="cc-name"
                  placeholder="Samendra Kumar"
                  value={cardForm.cardholderName}
                  onChange={(e) =>
                    handleFieldChange('cardholderName', e.target.value)
                  }
                  aria-invalid={Boolean(errors.cardholderName)}
                  aria-describedby={
                    errors.cardholderName ? 'cardholderName-error' : undefined
                  }
                />
                {errors.cardholderName && (
                  <p id="cardholderName-error" className="field-error" role="alert">
                    {errors.cardholderName}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="cardNumber">Card Number</label>
                <input
                  id="cardNumber"
                  name="cardNumber"
                  type="text"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="1234 5678 9012 3456"
                  value={cardForm.cardNumber}
                  onChange={(e) =>
                    handleFieldChange('cardNumber', e.target.value)
                  }
                  aria-invalid={Boolean(errors.cardNumber)}
                  aria-describedby={
                    errors.cardNumber ? 'cardNumber-error' : undefined
                  }
                />
                {errors.cardNumber && (
                  <p id="cardNumber-error" className="field-error" role="alert">
                    {errors.cardNumber}
                  </p>
                )}
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="expiryDate">Expiry Date</label>
                  <input
                    id="expiryDate"
                    name="expiryDate"
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    placeholder="MM/YY"
                    value={cardForm.expiryDate}
                    onChange={(e) =>
                      handleFieldChange('expiryDate', e.target.value)
                    }
                    aria-invalid={Boolean(errors.expiryDate)}
                    aria-describedby={
                      errors.expiryDate ? 'expiryDate-error' : undefined
                    }
                  />
                  {errors.expiryDate && (
                    <p id="expiryDate-error" className="field-error" role="alert">
                      {errors.expiryDate}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="cvv">CVV</label>
                  <input
                    id="cvv"
                    name="cvv"
                    type="password"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    placeholder="123"
                    maxLength={4}
                    value={cardForm.cvv}
                    onChange={(e) => handleFieldChange('cvv', e.target.value)}
                    aria-invalid={Boolean(errors.cvv)}
                    aria-describedby={errors.cvv ? 'cvv-error' : undefined}
                  />
                  {errors.cvv && (
                    <p id="cvv-error" className="field-error" role="alert">
                      {errors.cvv}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="cod-notice">
              <h3>Cash on Delivery Selected</h3>
              <p>
                Pay <strong>${cartTotal.toFixed(2)}</strong> in cash when your
                order is delivered. No card details are required.
              </p>
            </div>
          )}

          <button type="submit" className="submit-payment-btn">
            {paymentMethod === 'credit-card'
              ? `Pay $${cartTotal.toFixed(2)}`
              : `Place Order — $${cartTotal.toFixed(2)}`}
          </button>
        </form>
      </div>
    </section>
  );
}

export default PaymentPage;
