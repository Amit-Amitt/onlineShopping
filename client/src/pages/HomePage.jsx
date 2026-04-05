import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';

function HomePage({ products }) {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="page-stack">
      <section className="hero">
        <div className="hero__content">
          <span className="eyebrow">New Season Deals</span>
          <h1>Online shopping that feels fast, clean, and delightfully modern.</h1>
          <p>
            Explore curated electronics, fashion, home essentials, and smart gadgets with a
            responsive shopping experience built using React and Vite.
          </p>

          <div className="hero__actions">
            <Link className="button" to="/products">
              Shop Now
            </Link>
            <Link className="button button--ghost" to="/about-website">
              Explore Website
            </Link>
          </div>
        </div>

        <div className="hero__panel card">
          <div className="hero__stat">
            <strong>50K+</strong>
            <span>Monthly product searches</span>
          </div>
          <div className="hero__stat">
            <strong>8 Categories</strong>
            <span>Curated to keep browsing simple</span>
          </div>
          <div className="hero__stat">
            <strong>Local Cart Save</strong>
            <span>Your cart stays with you between refreshes</span>
          </div>
        </div>
      </section>

      <section className="promo-grid">
        <article className="promo-card">
          <h3>Flipkart-style layout</h3>
          <p>Bright, product-focused design with clear calls to action and neat shopping cards.</p>
        </article>
        <article className="promo-card">
          <h3>Dark mode built in</h3>
          <p>Switch between light and dark themes without losing the brand feel or readability.</p>
        </article>
        <article className="promo-card">
          <h3>Admin-ready flow</h3>
          <p>Add products from the dashboard and see them appear instantly across the storefront.</p>
        </article>
      </section>

      <section>
        <SectionHeading
          eyebrow="Featured Products"
          title="Trending picks for today"
          description="A few top products to help shoppers discover the catalog quickly."
        />
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
