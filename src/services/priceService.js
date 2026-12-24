import { createCache } from "../lib/cache";
import { createRateLimiter } from "../lib/rateLimiter";
import { retry } from "../lib/retry";

const PRICE_API = "https://api.example-prices.test/v1/simple/price";

// Looks up USD prices for token symbols, with caching, rate limiting and retries.
// The collaborators are injectable so the service can be tested without a network.
export function createPriceService({
  fetchImpl = (...args) => fetch(...args),
  cache = createCache({ ttlMs: 30000 }),
  limiter = createRateLimiter({ capacity: 10, refillPerSecond: 1 }),
} = {}) {
  async function getPrices(symbols) {
    const key = symbols.join(",");
    const cached = cache.get(key);
    if (cached) return cached;

    if (!limiter.tryRemove()) {
      throw new Error("Price lookups are rate limited. Try again shortly.");
    }

    const data = await retry(async () => {
      const response = await fetchImpl(`${PRICE_API}?symbols=${key}&vs=usd`);
      return response.json();
    });

    cache.set(key, data);
    return data;
  }

  return { getPrices };
}
