/**
 * EduCrop pricing API client.
 *
 * POST {VITE_PRICING_API_URL}
 *   body:    { students: number, modules: 'all' | string[] }   e.g. ['ams', 'rms']
 *   returns: { success, data: { tier, perStudentPerYear, tax, options[], ... } }
 *
 * The calculator treats the API as the source of the 1-year price and the
 * instalment plans, and falls back to its built-in pricing if the call fails.
 */
const PRICING_API_URL =
  import.meta.env.VITE_PRICING_API_URL ||
  'https://api-dxhkbc4rza-uc.a.run.app/api/erp/educrop/calculator';

const TIMEOUT_MS = 8000;
const cache = new Map();

/**
 * @param {{ students: number, modules: string[] }} input  module codes, e.g. ['AMS', 'RMS']
 * @param {AbortSignal} [signal]
 * @returns {Promise<object>} the `data` object from the API
 */
export async function fetchPricing({ students, modules }, signal) {
  const codes = modules.map((m) => m.toLowerCase()).sort();
  const key = `${students}|${codes.join(',')}`;
  if (cache.has(key)) return cache.get(key);

  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), TIMEOUT_MS);
  const onAbort = () => timeout.abort();
  signal?.addEventListener('abort', onAbort);

  try {
    const res = await fetch(PRICING_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ students, modules: codes }),
      signal: timeout.signal,
    });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json?.success || !json.data) {
      const reason = json?.errors?.[0]?.message || json?.message || `HTTP ${res.status}`;
      throw new Error(`Pricing API: ${reason}`);
    }
    if (!Array.isArray(json.data.options) || typeof json.data.perStudentPerYear !== 'number') {
      throw new Error('Pricing API: unexpected response shape');
    }
    cache.set(key, json.data);
    return json.data;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}
