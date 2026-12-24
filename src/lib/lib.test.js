import { describe, expect, it, vi } from "vitest";
import { createCache } from "./cache";
import { toCsv, escapeCell } from "./csv";
import { createEventBus } from "./eventBus";
import { createRateLimiter } from "./rateLimiter";
import { retry } from "./retry";

describe("createCache", () => {
  it("returns a stored value until it expires", () => {
    let time = 1000;
    const cache = createCache({ ttlMs: 500, now: () => time });
    cache.set("a", 1);
    expect(cache.get("a")).toBe(1);
    time = 1600;
    expect(cache.get("a")).toBeUndefined();
  });

  it("supports a per-entry ttl and delete", () => {
    let time = 0;
    const cache = createCache({ ttlMs: 100, now: () => time });
    cache.set("a", 1, 10);
    time = 20;
    expect(cache.get("a")).toBeUndefined();
    cache.set("b", 2);
    expect(cache.delete("b")).toBe(true);
    expect(cache.size).toBe(0);
  });
});

describe("retry", () => {
  it("returns the first successful result", async () => {
    const task = vi.fn().mockRejectedValueOnce(new Error("boom")).mockResolvedValue("ok");
    const sleep = vi.fn().mockResolvedValue();
    await expect(retry(task, { sleep })).resolves.toBe("ok");
    expect(task).toHaveBeenCalledTimes(2);
  });

  it("rethrows the last error after all attempts", async () => {
    const task = vi.fn().mockRejectedValue(new Error("always"));
    await expect(retry(task, { attempts: 2, sleep: async () => {} })).rejects.toThrow("always");
    expect(task).toHaveBeenCalledTimes(2);
  });
});

describe("createRateLimiter", () => {
  it("allows a burst up to capacity, then refuses", () => {
    const limiter = createRateLimiter({ capacity: 2, refillPerSecond: 1, now: () => 0 });
    expect(limiter.tryRemove()).toBe(true);
    expect(limiter.tryRemove()).toBe(true);
    expect(limiter.tryRemove()).toBe(false);
  });

  it("refills over time", () => {
    let time = 0;
    const limiter = createRateLimiter({ capacity: 1, refillPerSecond: 1, now: () => time });
    expect(limiter.tryRemove()).toBe(true);
    time = 1000;
    expect(limiter.tryRemove()).toBe(true);
  });
});

describe("createEventBus", () => {
  it("delivers events and supports unsubscribe", () => {
    const bus = createEventBus();
    const handler = vi.fn();
    const off = bus.on("ping", handler);
    bus.emit("ping", 1);
    off();
    bus.emit("ping", 2);
    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler).toHaveBeenCalledWith(1);
  });
});

describe("csv", () => {
  it("quotes cells that contain commas, quotes or newlines", () => {
    expect(escapeCell("a,b")).toBe('"a,b"');
    expect(escapeCell('say "hi"')).toBe('"say ""hi"""');
    expect(escapeCell(null)).toBe("");
  });

  it("builds rows in header order", () => {
    expect(toCsv(["a", "b"], [{ a: 1, b: "x,y" }])).toBe('a,b\n1,"x,y"');
  });
});
