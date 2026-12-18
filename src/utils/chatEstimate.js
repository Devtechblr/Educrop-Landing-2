/**
 * Price estimate for the chatbot's question flow.
 *
 * Uses the same pricing API as the "Get price" calculator (PriceQuoteModal),
 * for a 1-year plan paid in full. If the API cannot be reached it falls back to
 * the built-in price table below — keep that table in sync with PriceQuoteModal.
 */
import { fetchPricing } from '../services/pricingApi';

export const MODULES = [
  { code: 'AMS', name: 'Academics', share: 0.35 },
  { code: 'RMS', name: 'Fees & receipts', share: 0.3 },
  { code: 'TMS', name: 'Transport', share: 0.25 },
  { code: 'VMS', name: 'Visitor safety', share: 0.1 },
];

const TIERS = [
  { max: 200, rate: 250 },
  { max: 500, rate: 220 },
  { max: 1000, rate: 150 },
  { max: Infinity, rate: 130 },
];

const A_LA_CARTE_PREMIUM = 0.15;
export const MIN_ANNUAL_FEE = 15000;

export const tierRate = (students) => TIERS.find((t) => students <= t.max).rate;

export const inr = (v) => `₹${Math.round(v).toLocaleString('en-IN')}`;

function localEstimate(students, codes) {
  const rate = tierRate(students);
  const premium = codes.length === MODULES.length ? 1 : 1 + A_LA_CARTE_PREMIUM;
  const perStudent = MODULES
    .filter((m) => codes.includes(m.code))
    .reduce((sum, m) => sum + rate * m.share * premium, 0);
  return { perStudent, yearly: Math.max(perStudent * students, MIN_ANNUAL_FEE) };
}

/**
 * @param {number} students
 * @param {string[]} codes  e.g. ['AMS', 'RMS']
 * @returns {Promise<{ perStudent: number, yearly: number }>} yearly price before GST
 */
export async function estimatePrice(students, codes) {
  // Don't keep the visitor waiting in the chat: give up on the API after 3.5s
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const data = await fetchPricing({ students, modules: codes }, controller.signal);
    const opt = data.options.find((o) => o.installmentCount === 1) || data.options[0];
    const raw = opt.subtotal ?? (opt.gross + (opt.surcharge || 0));
    if (typeof raw !== 'number' || !Number.isFinite(raw)) throw new Error('bad price');
    return { perStudent: data.perStudentPerYear, yearly: Math.max(raw, MIN_ANNUAL_FEE) };
  } catch {
    return localEstimate(students, codes);
  } finally {
    clearTimeout(timer);
  }
}
