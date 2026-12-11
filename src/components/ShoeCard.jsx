import { useCart } from '../context/CartContext';

/**
 * Displays a single shoe product card with its image, brand, name, price,
 * and an Add to Cart button connected to CartContext.
 */
function ShoeCard({ shoe }) {
  const { addToCart } = useCart();

  return (
    <article className="shoe-card">
      <div className="shoe-image-wrap">
        <img
          src={shoe.image}
          alt={`${shoe.brand} ${shoe.name}`}
          className="shoe-image"
        />
      </div>

      <div className="shoe-info">
        <span className="shoe-brand">{shoe.brand}</span>
        <h3 className="shoe-name">{shoe.name}</h3>
        <p className="shoe-price">${shoe.price.toFixed(2)}</p>
      </div>

      <button
        type="button"
        className="add-to-cart-btn"
        onClick={() => addToCart(shoe)}
      >
        Add to Cart
      </button>
    </article>
  );
}

export default ShoeCard;
