// HQ countries on the Investors page (December 9, 2026).
// `code` is the ISO country code, used to pick the flag; `also` holds other names people may search for.
// A fund's HQ is written "City, Country" (e.g. "Paris, France"). A new country must be added here,
// or the build stops with a message naming it.
export const COUNTRIES: Record<string, { code: string; name: string; also?: string }> = {
  USA: { code: 'us', name: 'United States', also: 'USA US America' },
  UK: { code: 'gb', name: 'United Kingdom', also: 'UK Britain England Scotland' },
  Netherlands: { code: 'nl', name: 'Netherlands', also: 'Holland' },
  Germany: { code: 'de', name: 'Germany' },
  France: { code: 'fr', name: 'France' },
  Sweden: { code: 'se', name: 'Sweden' },
  Canada: { code: 'ca', name: 'Canada' },
  Switzerland: { code: 'ch', name: 'Switzerland' },
  Portugal: { code: 'pt', name: 'Portugal' },
  Norway: { code: 'no', name: 'Norway' },
  Spain: { code: 'es', name: 'Spain' },
  Monaco: { code: 'mc', name: 'Monaco' },
  Lithuania: { code: 'lt', name: 'Lithuania' },
  Italy: { code: 'it', name: 'Italy' },
  Greece: { code: 'gr', name: 'Greece' },
  China: { code: 'cn', name: 'China' },
  Bermuda: { code: 'bm', name: 'Bermuda' },
  Belgium: { code: 'be', name: 'Belgium' },
  // Added December 9, 2026 with the accelerators:
  India: { code: 'in', name: 'India' },
  Denmark: { code: 'dk', name: 'Denmark' },
  UAE: { code: 'ae', name: 'United Arab Emirates', also: 'UAE Emirates' },
  Singapore: { code: 'sg', name: 'Singapore' },
  Israel: { code: 'il', name: 'Israel' },
  'South Korea': { code: 'kr', name: 'South Korea', also: 'Korea' },
  'Saudi Arabia': { code: 'sa', name: 'Saudi Arabia', also: 'KSA' },
};

// "Paris, France" -> { city: "Paris", country: { code: "fr", name: "France" } }. An empty HQ gives nulls.
export function splitHq(hq: string | undefined, fund = '') {
  if (!hq) return { city: '', country: null };
  const parts = hq.split(',').map((p) => p.trim());
  const key = parts.pop()!;
  const country = COUNTRIES[key];
  if (!country) throw new Error(`Unknown HQ country "${key}" for ${fund}: add it to src/content/countries.ts`);
  return { city: parts.join(', '), country: { ...country, key } };
}
