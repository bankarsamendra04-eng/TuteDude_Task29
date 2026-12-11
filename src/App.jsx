import { useState } from 'react';
import { shoes } from './data/shoes';
import Navbar from './components/Navbar';
import ShoeList from './components/ShoeList';
import Cart from './components/Cart';
import PaymentPage from './pages/PaymentPage';
import './App.css';

/**
 * Root application component.
 * Switches between the shoe store view and the payment page while
 * CartProvider keeps shopping cart state synchronized across both views.
 */
function App() {
  const [activePage, setActivePage] = useState('store');

  function handleNavigateToStore(sectionId) {
    setActivePage('store');
    if (sectionId) {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleNavigateToPayment() {
    setActivePage('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div id="home" className="store-app">
      <Navbar
        activePage={activePage}
        onNavigateToStore={handleNavigateToStore}
        onNavigateToPayment={handleNavigateToPayment}
      />

      {activePage === 'store' ? (
        <>
          <main className="store-layout">
            <ShoeList shoes={shoes} />
            <Cart onProceedToPayment={handleNavigateToPayment} />
          </main>

          <section id="about-us" className="about-section" aria-label="About Us">
            <h2>About Us</h2>
            <p>
              SoleVault is a multi-brand online shoe store offering casual sneakers,
              running shoes, and mid-top boots across 9 footwear brands including
              MACTREE, Campus, U.S. POLO ASSN., ASIAN, Adidas, Puma, New Balance,
              and ASICS.
            </p>
          </section>
        </>
      ) : (
        <main>
          <PaymentPage onContinueShopping={() => handleNavigateToStore()} />
        </main>
      )}
    </div>
  );
}

export default App;
