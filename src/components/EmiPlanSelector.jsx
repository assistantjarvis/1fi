import { formatCurrency, getMonthName } from '../utils/helpers';

function EmiPlanSelector({ plans, selectedPlanId, onSelectPlan, price }) {
  if (!plans || plans.length === 0) {
    return (
      <div className="emi-section">
        <div className="emi-section-header">
          <p className="emi-section-title">
            <span aria-hidden="true">💳</span> EMI Plans
          </p>
          <p className="emi-section-subtitle">No EMI plans available for this variant</p>
        </div>
      </div>
    );
  }

  return (
    <div className="emi-section" role="group" aria-labelledby="emi-title">
      <div className="emi-section-header">
        <p className="emi-section-title" id="emi-title">
          <span aria-hidden="true">💳</span> EMI plans backed by mutual funds
        </p>
        <p className="emi-section-subtitle">
          Pay as low as {formatCurrency(plans[plans.length - 1]?.monthlyAmount)}/month
        </p>
      </div>

      <div className="emi-plans-list" role="radiogroup" aria-label="Choose EMI tenure">
        {plans.map((plan) => {
          const isSelected = selectedPlanId === plan._id;
          return (
            <div
              key={plan._id}
              className={`emi-plan-item ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectPlan(plan)}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              id={`emi-plan-${plan._id}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPlan(plan);
                }
              }}
            >
              <div className="emi-radio" aria-hidden="true">
                <span className="emi-radio-dot" />
              </div>

              <div className="emi-plan-info">
                <div className="emi-plan-main">
                  <span className="emi-plan-amount">
                    {formatCurrency(plan.monthlyAmount)}
                  </span>
                  <span className="emi-plan-tenure">
                    × {plan.tenureMonths} months
                  </span>
                </div>
                {plan.isCashbackApplicable && plan.cashback > 0 && (
                  <p className="emi-plan-cashback">
                    Additional cashback of {formatCurrency(plan.cashback)}
                  </p>
                )}
              </div>

              <span
                className={`emi-plan-badge ${plan.interestRate === 0 ? 'zero' : 'interest'}`}
              >
                {plan.interestRate === 0 ? '0% interest' : `${plan.interestRate}% interest`}
              </span>
            </div>
          );
        })}
      </div>

      <p className="emi-start-info">EMIs starting 3<sup>rd</sup> {getMonthName()}</p>
    </div>
  );
}

export default EmiPlanSelector;
