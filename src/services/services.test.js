import { beforeEach, describe, expect, it, vi } from "vitest";
import { createCache } from "../lib/cache";
import { createRateLimiter } from "../lib/rateLimiter";
import { activityCsv, portfolioCsv } from "./exporter";
import { countByDirection, filterByNetwork, groupByDay, mergeActivity } from "./activityFeed";
import { hideSmallBalances, largestHolding, summarize, valueOf } from "./portfolio";
import { createPriceService } from "./priceService";
import { DEFAULT_SETTINGS, loadSettings, resetSettings, updateSetting } from "./settings";

describe("portfolio", () => {
  const holdings = [
    { symbol: "SOL", networkId: "solana", units: "2000000000", decimals: 9 },
    { symbol: "USDC", networkId: "solana", units: "50000000", decimals: 6 },
  ];

  it("values a balance from the smallest unit", () => {
    expect(valueOf("2000000000", 9, 100)).toBe(200);
  });

  it("totals holdings and computes shares", () => {
    const { total, rows } = summarize(holdings, { SOL: 100, USDC: 1 });
    expect(total).toBe(250);
    expect(rows[0].share).toBeCloseTo(80);
    expect(rows[1].share).toBeCloseTo(20);
  });

  it("finds the largest holding and hides dust", () => {
    const { rows } = summarize(holdings, { SOL: 100, USDC: 0.01 });
    expect(largestHolding(rows).symbol).toBe("SOL");
    expect(hideSmallBalances(rows, 1).map((row) => row.symbol)).toEqual(["SOL"]);
  });
});

describe("activityFeed", () => {
  const a = { hash: "a", time: 100, networkId: "solana", direction: "sent" };
  const b = { hash: "b", time: 300, networkId: "ethereum", direction: "received" };
  const c = { hash: "c", time: 200, networkId: "solana", direction: "received" };

  it("merges, removes repeats and sorts newest first", () => {
    expect(mergeActivity([a, c], [b, a]).map((item) => item.hash)).toEqual(["b", "c", "a"]);
  });

  it("filters by network and counts directions", () => {
    expect(filterByNetwork([a, b, c], "solana")).toHaveLength(2);
    expect(filterByNetwork([a, b, c])).toHaveLength(3);
    expect(countByDirection([a, b, c])).toEqual({ sent: 1, received: 2 });
  });

  it("groups items that fall on the same day", () => {
    const groups = groupByDay([a, c]);
    expect(groups).toHaveLength(1);
    expect(groups[0].entries).toHaveLength(2);
  });
});

describe("exporter", () => {
  it("writes a header and one line per row", () => {
    const csv = portfolioCsv([
      { symbol: "SOL", networkId: "solana", units: "1500000000", decimals: 9, valueUsd: 150, share: 100 },
    ]);
    expect(csv.split("\n")).toEqual(["symbol,network,balance,valueUsd,share", "SOL,solana,1.5,150.00,100.0"]);
  });

  it("writes activity with ISO timestamps", () => {
    const csv = activityCsv([{ time: 0, networkId: "solana", direction: "sent", hash: "h", memo: "a,b" }]);
    expect(csv).toContain("1970-01-01T00:00:00.000Z");
    expect(csv).toContain('"a,b"');
  });
});

describe("priceService", () => {
  const makeService = (fetchImpl) =>
    createPriceService({
      fetchImpl,
      cache: createCache({ ttlMs: 1000, now: () => 0 }),
      limiter: createRateLimiter({ capacity: 5, refillPerSecond: 1, now: () => 0 }),
    });

  it("fetches once and serves repeated lookups from the cache", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ json: async () => ({ SOL: 100 }) });
    const service = makeService(fetchImpl);
    expect(await service.getPrices(["SOL"])).toEqual({ SOL: 100 });
    expect(await service.getPrices(["SOL"])).toEqual({ SOL: 100 });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("refuses when the rate limit is used up", async () => {
    const limiter = createRateLimiter({ capacity: 0, refillPerSecond: 0, now: () => 0 });
    const service = createPriceService({ fetchImpl: vi.fn(), limiter });
    await expect(service.getPrices(["SOL"])).rejects.toThrow(/rate limited/);
  });
});

describe("settings", () => {
  beforeEach(() => {
    const store = new Map();
    globalThis.localStorage = {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => store.set(key, String(value)),
      removeItem: (key) => store.delete(key),
    };
  });

  it("falls back to defaults and persists updates", () => {
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);
    updateSetting("theme", "light");
    expect(loadSettings().theme).toBe("light");
    expect(resetSettings()).toEqual(DEFAULT_SETTINGS);
  });
});
