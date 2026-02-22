import { Link } from 'react-router-dom';
import { formatCurrency, getDiscountPercent, getColorMap } from '../utils/helpers';

function ProductCard({ product }) {
  const colorMap = getColorMap();
  const discount = getDiscountPercent(product.mrp, product.price);

  const getColorHex = (colorName) => colorMap[colorName] || '#888888';

  return (
    <Link
      to={`/products/${product.slug}`}
      className="product-card"
      aria-label={`View ${product.name} - ${formatCurrency(product.price)}`}
    >
      <div className="product-card-badge">NEW</div>
      {discount > 0 && (
        <div className="product-card-discount">{discount}% OFF</div>
      )}

      <div className="product-card-image-wrap">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        ) : (
          <div style={{
            width: 120,
            height: 120,
            background: 'var(--border-light)',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 36
          }}>
            📱
          </div>
        )}
      </div>

      <div className="product-card-body">
        <p className="product-card-brand">{product.brand}</p>
        <h3 className="product-card-name">{product.name}</h3>

        {product.colorOptions && product.colorOptions.length > 0 && (
          <div className="product-card-variants" aria-label="Available colors">
            <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>
              Available in {product.colorOptions.length} finishes
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              {product.colorOptions.slice(0, 5).map((color) => (
                <span
                  key={color}
                  className="variant-dot"
                  style={{ backgroundColor: getColorHex(color) }}
                  title={color}
                  aria-label={color}
                />
              ))}
            </div>
          </div>
        )}

        <div className="product-card-pricing">
          <span className="price-current">{formatCurrency(product.price)}</span>
          {product.mrp > product.price && (
            <span className="price-mrp">{formatCurrency(product.mrp)}</span>
          )}
        </div>

        <div className="product-card-emi">
          <span className="product-card-emi-icon">💳</span>
          <p>
            EMI starts from {formatCurrency(Math.round(product.price / 12))}/mo
          </p>
        </div>
      </div>

      <div className="product-card-footer">
        <button
          className="btn-view-product"
          id={`btn-view-${product.slug}`}
          type="button"
          tabIndex={-1}
          aria-label={`View details for ${product.name}`}
        >
          View EMI Plans <span aria-hidden="true">→</span>
        </button>
      </div>
    </Link>
  );
}

export default ProductCard;
