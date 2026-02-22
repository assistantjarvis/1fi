import { useState, useEffect } from 'react';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    document.title = '1Fi EMI Store – Buy Smartphones on Easy EMI';
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await fetchProducts();
      setProducts(response.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="hero-section" aria-label="Hero section">
        <div className="hero-badge" aria-label="Feature highlight">
          <span aria-hidden="true">🚀</span>
          EMI Powered by Mutual Funds
        </div>
        <h1 className="hero-title">
          Your dream phone,<br />
          <span>affordable every month.</span>
        </h1>
        <p className="hero-subtitle">
          Shop the latest smartphones with flexible EMI plans backed by mutual funds.
          Zero processing fees. No hidden charges.
        </p>
        <div className="hero-stats" aria-label="Platform statistics">
          <div className="hero-stat">
            <p className="hero-stat-value">0%</p>
            <p className="hero-stat-label">Interest Plans</p>
          </div>
          <div className="hero-stat">
            <p className="hero-stat-value">7 Days</p>
            <p className="hero-stat-label">Easy Returns</p>
          </div>
          <div className="hero-stat">
            <p className="hero-stat-value">100K+</p>
            <p className="hero-stat-label">Happy Customers</p>
          </div>
          <div className="hero-stat">
            <p className="hero-stat-value">3-60</p>
            <p className="hero-stat-label">Months Tenure</p>
          </div>
        </div>
      </section>

      <section className="products-section" aria-label="Products listing">
        <div className="section-header">
          <h2 className="section-title">Featured Smartphones</h2>
          <p className="section-subtitle">
            Choose your device & pick an EMI plan that fits your budget
          </p>
        </div>

        {loading && (
          <div className="loading-state" role="status" aria-label="Loading products">
            <div className="spinner" aria-hidden="true" />
            <p className="loading-text">Loading products…</p>
          </div>
        )}

        {error && !loading && (
          <div className="error-state" role="alert">
            <span className="error-icon" aria-hidden="true">⚠️</span>
            <h3 className="error-title">Failed to load products</h3>
            <p className="error-message">{error}</p>
            <button
              className="btn-back"
              onClick={loadProducts}
              id="btn-retry-products"
              type="button"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="error-state">
            <span className="error-icon" aria-hidden="true">📦</span>
            <h3 className="error-title">No products found</h3>
            <p className="error-message">
              We couldn't find any products right now. Please check back soon.
            </p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="products-grid" role="list" aria-label="Product catalog">
            {products.map((product) => (
              <div key={product._id} role="listitem">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="trust-badges container" aria-label="Trust indicators">
        <div className="trust-badge">
          <span className="trust-badge-icon" aria-hidden="true">🔒</span>
          <span>100% Secure Payments</span>
        </div>
        <div className="trust-badge">
          <span className="trust-badge-icon" aria-hidden="true">✅</span>
          <span>RBI Regulated</span>
        </div>
        <div className="trust-badge">
          <span className="trust-badge-icon" aria-hidden="true">🚚</span>
          <span>Free Delivery</span>
        </div>
        <div className="trust-badge">
          <span className="trust-badge-icon" aria-hidden="true">↩️</span>
          <span>7-Day Easy Returns</span>
        </div>
        <div className="trust-badge">
          <span className="trust-badge-icon" aria-hidden="true">💼</span>
          <span>Backed by Mutual Funds</span>
        </div>
      </div>

      <footer className="footer" role="contentinfo">
        <p className="footer-logo"><span>1</span>Fi</p>
        <p>
          Making premium smartphones accessible to everyone with EMI plans backed by mutual funds.
          No hidden charges, no processing fees.
        </p>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="/">Products</a>
          <a href="#">How It Works</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Us</a>
        </nav>
        <div className="footer-bottom">
          © {new Date().getFullYear()} 1Fi EMI Store. All rights reserved. Built for the 1Fi Full Stack Assignment.
        </div>
      </footer>
    </>
  );
}

export default HomePage;
