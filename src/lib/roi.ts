/** Walker's Landing ROI model. Formulas are identical to the original calculator. */

export const DEFAULTS = { purchase: 240000, down: 35000, rent: 1550, mgmt: 8 };
export const TAX_RATE = 0.0086; // 0.86% of purchase price annually
export const INSURANCE = 360; // flat annual insurance
export const HOA = 300; // $25/month
export const CLOSING = 0.03; // 3% of purchase price
export const BAR_MAX = 10; // % that fills the comparison bar

export type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'AUD' | 'CNY' | 'VND';
export type Currency = { code: CurrencyCode; locale: string; rate: number; label: string; symbol: string };

/** Fallback rates; replaced with live rates from open.er-api.com when available. */
export const CURRENCIES: Record<CurrencyCode, Currency> = {
  USD: { code: 'USD', locale: 'en-US', rate: 1, label: 'US Dollar', symbol: '$' },
  GBP: { code: 'GBP', locale: 'en-GB', rate: 0.79, label: 'British Pound', symbol: '£' },
  EUR: { code: 'EUR', locale: 'de-DE', rate: 0.92, label: 'Euro', symbol: '€' },
  AUD: { code: 'AUD', locale: 'en-AU', rate: 1.53, label: 'Australian Dollar', symbol: 'A$' },
  CNY: { code: 'CNY', locale: 'zh-CN', rate: 7.24, label: 'Chinese Yuan', symbol: '¥' },
  VND: { code: 'VND', locale: 'vi-VN', rate: 25400, label: 'Vietnamese Dong', symbol: '₫' },
};

export function calculate(purchase: number, downInput: number, monthlyRent: number, mgmtPct: number) {
  const downAmount = Math.min(downInput, purchase);
  const loanAmount = Math.max(0, purchase - downAmount);
  const closingCosts = purchase * CLOSING;
  const cashRequired = downAmount + closingCosts;

  const grossAnnualRent = monthlyRent * 12;
  const mgmtFeeAmount = grossAnnualRent * (mgmtPct / 100);
  const netRentalIncome = grossAnnualRent - mgmtFeeAmount;

  const propertyTax = purchase * TAX_RATE;
  const totalExpenses = propertyTax + INSURANCE + HOA;

  const annualCashFlow = netRentalIncome - totalExpenses;
  const monthlyCashFlow = annualCashFlow / 12;

  return {
    purchase, downAmount, loanAmount, closingCosts, cashRequired,
    grossAnnualRent, mgmtFeeAmount, netRentalIncome,
    propertyTax, totalExpenses, annualCashFlow, monthlyCashFlow,
    grossROI: (grossAnnualRent / purchase) * 100,
    netROI: (annualCashFlow / purchase) * 100,
    coCROI: cashRequired > 0 ? (annualCashFlow / cashRequired) * 100 : 0,
  };
}

export const fmtPct = (n: number) => n.toFixed(2) + '%';
export const fmtMoney = (n: number, c: Currency) =>
  new Intl.NumberFormat(c.locale, { style: 'currency', currency: c.code, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n * c.rate);
