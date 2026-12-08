import { useQuery } from '@tanstack/react-query';

const endpoint = 'https://api.coingecko.com/api/v3/simple/price?ids=vayla&vs_currencies=usd&include_24hr_vol=true&include_24hr_change=true&include_market_cap=true&include_last_updated_at=true';
const cacheKey = 'vayla-market-usd-v1';
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumSignificantDigits: 5 });
const compactUsd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 2 });

async function fetchVaylaMarket() {
  let quote;
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) ?? 'null');
    const age = Date.now() - cached?.fetchedAt;
    if (age >= 0 && age < 60000) quote = cached.quote;
  } catch {
    // Storage can be unavailable in private browsers.
  }
  const fromCache = Boolean(quote);
  if (!fromCache) {
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`CoinGecko HTTP ${response.status}`);
    quote = (await response.json()).vayla;
  }
  const age = Date.now() - quote?.last_updated_at * 1000;
  if (!(Number.isFinite(quote?.usd) && quote.usd > 0 && age >= -60000 && age <= 900000)) {
    throw new Error('No current VAYLA quote');
  }
  if (!fromCache) {
    try {
      localStorage.setItem(cacheKey, JSON.stringify({ quote, fetchedAt: Date.now() }));
    } catch {
      // The quote remains usable without a persistent cache.
    }
  }
  const change = quote.usd_24h_change;
  const volume = quote.usd_24h_vol;
  return {
    price: usd.format(quote.usd),
    change: Number.isFinite(change) ? `${change >= 0 ? '+' : ''}${change.toFixed(2)}%` : null,
    marketCap: quote.usd_market_cap > 0 ? compactUsd.format(quote.usd_market_cap) : null,
    volume: Number.isFinite(volume) && volume >= 0 ? compactUsd.format(volume) : null,
    updatedAt: new Date(quote.last_updated_at * 1000).toISOString(),
  };
}

export function useVaylaMarket() {
  const query = useQuery({
    queryKey: ['vayla-market-usd'],
    queryFn: fetchVaylaMarket,
    staleTime: 60_000,
    refetchInterval: 60_000,
    retry: false,
  });
  return query.isError ? undefined : query.data;
}
