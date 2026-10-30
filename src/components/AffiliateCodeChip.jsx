import { useUserAuth } from '../context/UserAuthContext';
import { affiliateCodeLabel, affiliateCodeVisible } from '../utils/affiliateDisplay';

/**
 * Shows store referral/discount code when affiliate is live + showCodeOnSite.
 * hideCode: only «کد تخفیف X٪» + copy (copies the real code, does not show it).
 */
export default function AffiliateCodeChip({
  store,
  compact = false,
  hideCode = false,
  plain = false,
}) {
  const { flash } = useUserAuth();
  if (!affiliateCodeVisible(store)) return null;

  const { code, discountLabel, discountTitle } = affiliateCodeLabel(store);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      flash?.('کد کپی شد.', 'success');
    } catch {
      flash?.('کپی نشد؛ دستی وارد کن.', 'error');
    }
  };

  if (hideCode) {
    return (
      <div
        className={`affiliate-code-chip affiliate-code-chip--box${
          plain ? ' affiliate-code-chip--static' : ''
        }`}
        data-testid="affiliate-code-chip"
      >
        <span className="affiliate-code-chip__label">{discountTitle}</span>
        <button type="button" className="affiliate-code-chip__copy" onClick={copy}>
          کپی
        </button>
      </div>
    );
  }

  return (
    <div
      className={`affiliate-code-chip${compact ? ' affiliate-code-chip--compact' : ''}`}
      data-testid="affiliate-code-chip"
    >
      {!compact ? (
        <span className="affiliate-code-chip__label">
          کد رفرال{discountLabel}:
        </span>
      ) : (
        <span className="affiliate-code-chip__label">کد</span>
      )}
      <code className="affiliate-code-chip__code" dir="ltr">
        {code}
      </code>
      <button type="button" className="affiliate-code-chip__copy" onClick={copy}>
        کپی
      </button>
    </div>
  );
}
