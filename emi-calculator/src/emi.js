/**
 * EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 *   P = principal, r = monthly rate (annual % / 12 / 100), n = months
 * A 0% loan is handled separately (P / n) to avoid dividing by zero.
 */
export function calculateEMI(principal, annualRatePercent, months) {
  const r = annualRatePercent / 12 / 100;
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export const LIMITS = {
  amount: { min: 10000, max: 100000000 }, // ₹10,000 to ₹10 crore
  rate: { min: 1, max: 40 }, // % per year
  months: { min: 1, max: 360 }, // up to 30 years
};

/** Parses text like "10,00,000" or "8.5". Returns NaN for anything not a plain number. */
export function parseNumber(text) {
  const cleaned = String(text).replace(/,/g, "").trim();
  if (cleaned === "" || !/^\d*\.?\d+$|^\d+\.$/.test(cleaned)) return NaN;
  return Number(cleaned);
}
