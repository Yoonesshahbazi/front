/**
 * @vitest-environment node
 */
import { describe, expect, it } from 'vitest';
import {
  affiliateCodeLabel,
  affiliateCodeVisible,
  affiliateDiscountStarText,
  affiliateOfferBadge,
  maskDiscountCode,
  offersHaveAffiliateMix,
  shortCapacityLabel,
} from './affiliateDisplay';

describe('affiliateDisplay', () => {
  it('hides when show flag off or code empty', () => {
    expect(affiliateCodeVisible({ showCodeOnSite: false, referralCode: 'X' })).toBe(false);
    expect(affiliateCodeVisible({ showCodeOnSite: true, referralCode: '' })).toBe(false);
  });

  it('treats a locked public payload as a discount code without the secret', () => {
    expect(
      affiliateCodeVisible({
        showCodeOnSite: true,
        referralCode: '',
        hasDiscountCode: true,
      }),
    ).toBe(true);
    expect(maskDiscountCode()).toBe('••••••••');
    expect(maskDiscountCode()).not.toContain('COREMEGA');
  });

  it('uses dynamic code and discount from API shape', () => {
    expect(affiliateCodeVisible({ showCodeOnSite: true, referralCode: 'YC-1' })).toBe(true);
    const { code, discountLabel } = affiliateCodeLabel({
      showCodeOnSite: true,
      referralCode: 'COREMEGA',
      userDiscountPercent: 5,
    });
    expect(code).toBe('COREMEGA');
    expect(discountLabel).toContain('5');
  });

  it('builds a list badge only for stores with a visible code', () => {
    expect(affiliateOfferBadge({ showCodeOnSite: false, referralCode: 'X' })).toBe('');
    expect(
      affiliateOfferBadge({
        showCodeOnSite: true,
        referralCode: 'COREMEGA',
        userDiscountPercent: 5,
      }),
    ).toBe('کد تخفیف 5٪');
    expect(
      affiliateOfferBadge({ showCodeOnSite: true, referralCode: 'COREMEGA' }),
    ).toBe('کد تخفیف');
  });

  it('builds discountTitle without exposing the code string', () => {
    expect(
      affiliateCodeLabel({
        showCodeOnSite: true,
        referralCode: 'COREMEGA',
        userDiscountPercent: 5,
      }).discountTitle,
    ).toBe('کد تخفیف 5٪');
  });

  it('keeps cover-star percent identical to the chip discount title', () => {
    const store = {
      showCodeOnSite: true,
      referralCode: 'COREMEGA',
      userDiscountPercent: 5.0,
    };
    expect(affiliateDiscountStarText(store)).toBe('5');
    expect(affiliateCodeLabel(store).discountTitle).toBe(
      `کد تخفیف ${affiliateDiscountStarText(store)}٪`,
    );
    expect(
      affiliateDiscountStarText({ showCodeOnSite: false, referralCode: 'X' }),
    ).toBe('');
  });

  it('shortens capacity labels for the sticky float', () => {
    expect(shortCapacityLabel('ظرفیت ۳ · فقط آنلاین', 3)).toBe('ظرفیت ۳');
    expect(shortCapacityLabel('', 2)).toBe('ظرفیت 2');
  });

  it('detects mixed affiliate offers in a compare list', () => {
    expect(
      offersHaveAffiliateMix([
        { store: { showCodeOnSite: true, referralCode: 'A' } },
        { store: { showCodeOnSite: false, referralCode: '' } },
      ]),
    ).toBe(true);
    expect(
      offersHaveAffiliateMix([
        { store: { showCodeOnSite: true, referralCode: 'A' } },
        { store: { showCodeOnSite: true, referralCode: 'B' } },
      ]),
    ).toBe(false);
  });
});
