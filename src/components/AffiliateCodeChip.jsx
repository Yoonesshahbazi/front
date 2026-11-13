import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useUserAuth } from '../context/UserAuthContext';
import { api } from '../services/api';
import {
  affiliateCodeLabel,
  affiliateCodeVisible,
  maskDiscountCode,
} from '../utils/affiliateDisplay';

/**
 * Discount code is visible and copyable only after login.
 * Guests see a mask; copying sends them to the auth form.
 */
export default function AffiliateCodeChip({
  store,
  compact = false,
  hideCode = false,
  plain = false,
}) {
  const { flash, isAuthenticated } = useUserAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const inlineCode = affiliateCodeLabel(store).code;
  const visible = affiliateCodeVisible(store);
  const [fetchedCode, setFetchedCode] = useState('');
  const [fetching, setFetching] = useState(false);

  const storeId = store?.id || store?.storeId || '';

  useEffect(() => {
    if (!visible || !isAuthenticated || inlineCode || !storeId) {
      setFetchedCode('');
      setFetching(false);
      return undefined;
    }
    let alive = true;
    setFetching(true);
    api
      .getStoreDiscountCode(storeId)
      .then((data) => {
        if (!alive) return;
        const value = String(data?.referralCode || data?.referral_code || '').trim();
        setFetchedCode(value);
      })
      .catch(() => {
        if (alive) setFetchedCode('');
      })
      .finally(() => {
        if (alive) setFetching(false);
      });
    return () => {
      alive = false;
    };
  }, [visible, isAuthenticated, inlineCode, storeId]);

  if (!visible) return null;

  const { discountLabel, discountTitle } = affiliateCodeLabel(store);
  const realCode = inlineCode || fetchedCode;
  const locked = !isAuthenticated;
  const covered = locked || !realCode;
  const shownCode = covered ? maskDiscountCode() : realCode;

  const copy = async () => {
    if (locked) {
      flash?.('برای دیدن کد تخفیف وارد شو یا ثبت‌نام کن.', 'info');
      const next = `${location.pathname}${location.search}` || '/';
      navigate(`/auth?tab=login&next=${encodeURIComponent(next)}`);
      return;
    }
    if (!realCode) {
      flash?.('کد تخفیف هنوز آماده نیست.', 'pending');
      return;
    }
    try {
      await navigator.clipboard.writeText(realCode);
      flash?.('کد کپی شد.', 'success');
    } catch {
      flash?.('کپی نشد؛ دستی وارد کن.', 'error');
    }
  };

  const codeNode = covered ? (
    <code
      className="affiliate-code-chip__code affiliate-code-chip__code--locked"
      dir="ltr"
      data-testid="affiliate-code-value"
      aria-hidden="true"
    >
      <span className="affiliate-code-chip__veil">{shownCode}</span>
    </code>
  ) : (
    <code className="affiliate-code-chip__code" dir="ltr" data-testid="affiliate-code-value">
      {shownCode}
    </code>
  );

  if (hideCode) {
    return (
      <div
        className={`affiliate-code-chip affiliate-code-chip--box${
          plain ? ' affiliate-code-chip--static' : ''
        }`}
        data-testid="affiliate-code-chip"
      >
        <span className="affiliate-code-chip__label">{discountTitle}</span>
        {codeNode}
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
      {codeNode}
      <button type="button" className="affiliate-code-chip__copy" onClick={copy}>
        کپی
      </button>
    </div>
  );
}
