import ShoeCard from './ShoeCard';

/**
 * Renders the grid of available shoes on the left side of the desktop layout
 * using Array.map().
 */
function ShoeList({ shoes }) {
  return (
    <section id="categories" className="shoe-section" aria-label="Shoe Categories">
      <div className="section-header">
        <h2>Categories &amp; Shoes</h2>
        <span className="item-count">{shoes.length} styles</span>
      </div>

      <div className="shoe-grid">
        {shoes.map((shoe) => (
          <ShoeCard key={shoe.id} shoe={shoe} />
        ))}
      </div>
    </section>
  );
}

export default ShoeList;
