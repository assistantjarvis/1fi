import { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchProductBySlug } from '../services/api';
import EmiPlanSelector from '../components/EmiPlanSelector';
import ProceedModal from '../components/ProceedModal';
import Toast from '../components/Toast';
import { formatCurrency, getDiscountPercent, getSavings, getColorMap } from '../utils/helpers';

function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedStorage, setSelectedStorage] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'default' });

  const colorMap = getColorMap();

  useEffect(() => {
    loadProduct();
  }, [slug]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchProductBySlug(slug);
      const data = response.data;
      setProduct(data);

      const firstVariant = data.variants[0];
      setSelectedColor(firstVariant.color);
      setSelectedStorage(firstVariant.storage);
      setSelectedVariant(firstVariant);
      setSelectedPlan(firstVariant.emiPlans?.[0] || null);
      setActiveImageIndex(0);

      document.title = `${data.name} – Buy on EMI | 1Fi Store`;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resolveVariant = useCallback(
    (color, storage) => {
      if (!product) return null;
      return (
        product.variants.find(
          (v) => v.color === color && v.storage === storage
        ) ||
        product.variants.find((v) => v.color === color) ||
        product.variants.find((v) => v.storage === storage) ||
        product.variants[0]
      );
    },
    [product]
  );

  const handleColorSelect = (color) => {
    setSelectedColor(color);
    const variant = resolveVariant(color, selectedStorage);
    if (variant) {
      setSelectedVariant(variant);
      setSelectedPlan(variant.emiPlans?.[0] || null);
      setActiveImageIndex(0);
    }
  };

  const handleStorageSelect = (storage) => {
    setSelectedStorage(storage);
    const variant = resolveVariant(selectedColor, storage);
    if (variant) {
      setSelectedVariant(variant);
      setSelectedPlan(variant.emiPlans?.[0] || null);
      setActiveImageIndex(0);
    }
  };

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };

  const handleProceed = () => {
    if (!selectedPlan) {
      showToast('Please select an EMI plan first', 'default');
      return;
    }
    setShowModal(true);
  };

  const handleConfirmProceed = () => {
    setShowModal(false);
    showToast(
      `Order confirmed! ${formatCurrency(selectedPlan.monthlyAmount)}/month for ${selectedPlan.tenureMonths} months`,
      'success'
    );
  };

  const showToast = (message, type = 'default') => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3500);
  };

  const images = selectedVariant?.images || [];
  const discount = getDiscountPercent(selectedVariant?.mrp, selectedVariant?.price);
  const savings = getSavings(selectedVariant?.mrp, selectedVariant?.price);
  const uniqueColors = [...new Set(product?.variants.map((v) => v.color) || [])];
  const uniqueStorages = [...new Set(product?.variants.map((v) => v.storage).filter(Boolean) || [])];

  if (loading) {
    return (
      <div className="product-page">
        <div className="loading-state" role="status" aria-label="Loading product">
          <div className="spinner" aria-hidden="true" />
          <p className="loading-text">Loading product details…</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-page">
        <div className="error-state" role="alert">
          <span className="error-icon" aria-hidden="true">😕</span>
          <h2 className="error-title">Product not found</h2>
          <p className="error-message">
            {error || 'We could not find this product. It may have been removed or the URL is incorrect.'}
          </p>
          <button
            className="btn-back"
            onClick={() => navigate('/')}
            id="btn-back-home"
            type="button"
          >
            ← Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span className="breadcrumb-sep" aria-hidden="true">›</span>
        <Link to="/">Smart Phones</Link>
        <span className="breadcrumb-sep" aria-hidden="true">›</span>
        <span className="breadcrumb-sep" aria-hidden="true">›</span>
        <Link to="/">{product.brand}</Link>
        <span className="breadcrumb-sep" aria-hidden="true">›</span>
        <span className="breadcrumb-current" aria-current="page">
          {selectedVariant?.name || product.name}
        </span>
      </nav>

      <div className="product-layout">
        <aside className="product-gallery" aria-label="Product images">
          <div className="product-main-image">
            {images.length > 0 ? (
              <img
                src={images[activeImageIndex]}
                alt={`${selectedVariant?.name || product.name} - Image ${activeImageIndex + 1}`}
                key={images[activeImageIndex]}
              />
            ) : (
              <span style={{ fontSize: 80 }} aria-label="Product placeholder">📱</span>
            )}
          </div>

          {images.length > 1 && (
            <div
              className="product-thumbnails"
              role="tablist"
              aria-label="Product image gallery"
            >
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`product-thumbnail ${i === activeImageIndex ? 'active' : ''}`}
                  onClick={() => setActiveImageIndex(i)}
                  role="tab"
                  aria-selected={i === activeImageIndex}
                  aria-label={`View image ${i + 1}`}
                  id={`thumbnail-${i}`}
                  type="button"
                >
                  <img src={img} alt={`Thumbnail ${i + 1}`} loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </aside>

        <section className="product-info" aria-label="Product details">
          <div className="product-tag" aria-label="Product status">
            <span aria-hidden="true">✨</span> NEW
          </div>

          <div>
            <h1 className="product-name">{product.name}</h1>
            {selectedVariant && (
              <p className="product-variant-title">
                {[selectedStorage, selectedColor].filter(Boolean).join(', ')}
              </p>
            )}
          </div>

          <div className="product-pricing">
            <p className="product-price">
              {formatCurrency(selectedVariant?.price)}
            </p>
            {selectedVariant?.mrp > selectedVariant?.price && (
              <div className="product-price-row">
                <span className="product-mrp">{formatCurrency(selectedVariant.mrp)}</span>
                <span className="product-discount">-{discount}%</span>
                <span className="product-savings">Save {formatCurrency(savings)}</span>
              </div>
            )}
          </div>

          {uniqueColors.length > 0 && (
            <div className="selector-section" aria-label="Color selection">
              <p className="selector-label">
                Color: <span>{selectedColor}</span>
              </p>
              <div className="color-selector-row" role="radiogroup" aria-label="Choose color">
                {uniqueColors.map((color) => (
                  <button
                    key={color}
                    className={`color-selector-btn ${selectedColor === color ? 'active' : ''}`}
                    onClick={() => handleColorSelect(color)}
                    role="radio"
                    aria-checked={selectedColor === color}
                    id={`color-btn-${color.replace(/\s+/g, '-').toLowerCase()}`}
                    type="button"
                  >
                    <span
                      className="color-dot"
                      style={{
                        backgroundColor: colorMap[color] || '#999',
                        border: color === 'Arctic Dawn' ? '1px solid #ccc' : undefined
                      }}
                      aria-hidden="true"
                    />
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {uniqueStorages.length > 0 && (
            <div className="selector-section" aria-label="Storage selection">
              <p className="selector-label">
                Storage: <span>{selectedStorage}</span>
              </p>
              <div className="selector-row" role="radiogroup" aria-label="Choose storage">
                {uniqueStorages.map((storage) => (
                  <button
                    key={storage}
                    className={`selector-btn ${selectedStorage === storage ? 'active' : ''}`}
                    onClick={() => handleStorageSelect(storage)}
                    role="radio"
                    aria-checked={selectedStorage === storage}
                    id={`storage-btn-${storage.replace(/\s+/g, '-').toLowerCase()}`}
                    type="button"
                  >
                    {storage}
                  </button>
                ))}
              </div>
            </div>
          )}

          <EmiPlanSelector
            plans={selectedVariant?.emiPlans || []}
            selectedPlanId={selectedPlan?._id}
            onSelectPlan={handlePlanSelect}
            price={selectedVariant?.price}
          />

          <div className="proceed-section">
            <button
              className="btn-proceed"
              onClick={handleProceed}
              id="btn-proceed-emi"
              type="button"
              disabled={!selectedPlan}
              aria-label={
                selectedPlan
                  ? `Buy on ${selectedPlan.tenureMonths} months EMI – ${formatCurrency(selectedPlan.monthlyAmount)} per month`
                  : 'Select an EMI plan to proceed'
              }
            >
              <span>
                {selectedPlan
                  ? `Buy on ${selectedPlan.tenureMonths} months EMI`
                  : 'Select an EMI Plan'}
              </span>
              {selectedPlan && (
                <span className="btn-proceed-summary">
                  {formatCurrency(selectedPlan.monthlyAmount)}/month
                </span>
              )}
            </button>
          </div>

          <div className="seller-info" aria-label="Seller information">
            <span className="seller-icon" aria-hidden="true">🏪</span>
            <div className="seller-details">
              <h4>Sold by</h4>
              <p>
                <a href="#" className="seller-link">{product.seller}</a>
                &nbsp;— Trusted Seller
              </p>
            </div>
          </div>

          <div className="shipping-info" aria-label="Shipping information">
            <h4>
              <span aria-hidden="true">🚚</span> Shipping Details
            </h4>
            <p>{product.shippingInfo}</p>
          </div>

          <div className="trust-badges" aria-label="Shopping trust indicators">
            <div className="trust-badge">
              <span className="trust-badge-icon" aria-hidden="true">🔒</span>
              <span>Secure</span>
            </div>
            <div className="trust-badge">
              <span className="trust-badge-icon" aria-hidden="true">✅</span>
              <span>Genuine</span>
            </div>
            <div className="trust-badge">
              <span className="trust-badge-icon" aria-hidden="true">↩️</span>
              <span>7-Day Return</span>
            </div>
            <div className="trust-badge">
              <span className="trust-badge-icon" aria-hidden="true">🛡️</span>
              <span>Warranty</span>
            </div>
          </div>
        </section>
      </div>

      <ProceedModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmProceed}
        selectedPlan={selectedPlan}
        productName={product.name}
        variantName={selectedVariant?.name}
      />

      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
      />
    </div>
  );
}

export default ProductPage;
