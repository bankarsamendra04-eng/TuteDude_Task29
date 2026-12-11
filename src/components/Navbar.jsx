import { useCart } from '../context/CartContext';

/**
 * Top navigation bar with the store logo on the left and navigation links.
 * Works seamlessly from both the store view and the payment view.
 */
function Navbar({ activePage, onNavigateToStore, onNavigateToPayment }) {
  const { totalItems } = useCart();

  function handleSectionLink(event, sectionId) {
    if (activePage !== 'store') {
      event.preventDefault();
      onNavigateToStore(sectionId);
    }
  }

  return (
    <header className="navbar">
      <a
        href="#home"
        className="navbar-logo"
        onClick={(event) => handleSectionLink(event, 'home')}
      >
        <svg
          className="navbar-logo-icon"
          viewBox="0 0 32 32"
          width="28"
          height="28"
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#181818" />
          <path
            d="M7 20.5h18c.8 0 1.5-.6 1.5-1.4 0-.7-.5-1.3-1.2-1.4l-4.5-.9-3.6-4.3c-.4-.5-1.1-.6-1.6-.2l-1.8 1.3-2.9-2.2c-.5-.4-1.2-.2-1.5.3L6.1 17.8c-.3.6-.1 1.4.4 1.9.2.5.3.8.5.8z"
            fill="#ffffff"
          />
        </svg>
        <span className="navbar-logo-text">SoleVault</span>
      </a>

      <nav aria-label="Primary Navigation">
        <ul className="navbar-links">
          <li>
            <a
              href="#home"
              className="nav-link"
              onClick={(event) => handleSectionLink(event, 'home')}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#categories"
              className="nav-link"
              onClick={(event) => handleSectionLink(event, 'categories')}
            >
              Categories
            </a>
          </li>
          <li>
            <a
              href="#about-us"
              className="nav-link"
              onClick={(event) => handleSectionLink(event, 'about-us')}
            >
              About Us
            </a>
          </li>
          <li>
            <button
              type="button"
              className={`nav-link nav-cart-btn ${activePage === 'payment' ? 'is-active' : ''}`}
              onClick={onNavigateToPayment}
            >
              Payment ({totalItems})
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
