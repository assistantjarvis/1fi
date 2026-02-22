import { formatCurrency } from '../utils/helpers';

function ProceedModal({ isOpen, onClose, onConfirm, selectedPlan, productName, variantName }) {
  if (!isOpen || !selectedPlan) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal">
        <div className="modal-icon" aria-hidden="true">🎉</div>
        <h2 className="modal-title" id="modal-title">You're almost there!</h2>
        <p className="modal-subtitle">
          Confirm your selected EMI plan to proceed with the purchase of <strong>{productName}</strong>.
        </p>

        <div className="modal-plan-summary" aria-label="Selected plan summary">
          <div className="modal-plan-row">
            <span>Product</span>
            <span>{variantName || productName}</span>
          </div>
          <div className="modal-plan-row">
            <span>Monthly EMI</span>
            <span>{formatCurrency(selectedPlan.monthlyAmount)}</span>
          </div>
          <div className="modal-plan-row">
            <span>Tenure</span>
            <span>{selectedPlan.tenureMonths} months</span>
          </div>
          <div className="modal-plan-row">
            <span>Interest Rate</span>
            <span>{selectedPlan.interestRate === 0 ? '0% (No-Cost EMI)' : `${selectedPlan.interestRate}%`}</span>
          </div>
          {selectedPlan.isCashbackApplicable && selectedPlan.cashback > 0 && (
            <div className="modal-plan-row">
              <span>Cashback</span>
              <span style={{ color: 'var(--accent-dark)' }}>
                +{formatCurrency(selectedPlan.cashback)}
              </span>
            </div>
          )}
          <div className="modal-plan-row">
            <span>Total Payable</span>
            <span>{formatCurrency(selectedPlan.monthlyAmount * selectedPlan.tenureMonths)}</span>
          </div>
        </div>

        <div className="modal-actions">
          <button
            className="btn-modal-cancel"
            onClick={onClose}
            id="modal-cancel-btn"
            type="button"
          >
            Cancel
          </button>
          <button
            className="btn-modal-confirm"
            onClick={onConfirm}
            id="modal-confirm-btn"
            type="button"
          >
            Confirm & Proceed ✓
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProceedModal;
