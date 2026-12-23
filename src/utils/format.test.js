import { describe, expect, it } from "vitest";
import { toUserMessage } from "./errors";
import { formatBlockTime, formatLamports, shortenAddress } from "./format";

describe("formatLamports", () => {
  it("formats whole and fractional SOL without trailing zeros", () => {
    expect(formatLamports(2000000000n)).toBe("2");
    expect(formatLamports(1500000000n)).toBe("1.5");
    expect(formatLamports(5000n)).toBe("0.000005");
    expect(formatLamports(0n)).toBe("0");
    expect(formatLamports(1n)).toBe("0.000000001");
  });

  it("accepts numbers and numeric strings", () => {
    expect(formatLamports(1500000000)).toBe("1.5");
    expect(formatLamports("2500000000")).toBe("2.5");
  });

  it("keeps the sign of a negative value", () => {
    expect(formatLamports(-1500000000n)).toBe("-1.5");
  });
});

describe("shortenAddress", () => {
  it("shortens long values and leaves short ones alone", () => {
    expect(shortenAddress("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 4)).toBe("ABCD...WXYZ");
    expect(shortenAddress("ABCDEFGHIJK", 4)).toBe("ABCDEFGHIJK");
    expect(shortenAddress("", 4)).toBe("");
    expect(shortenAddress(undefined)).toBe("");
  });
});

describe("formatBlockTime", () => {
  it("shows Pending when the cluster has no block time yet", () => {
    expect(formatBlockTime(null)).toBe("Pending");
    expect(formatBlockTime(undefined)).toBe("Pending");
  });

  it("formats seconds since the epoch in the given time zone", () => {
    // 2023-11-14 22:13:20 UTC
    const text = formatBlockTime(1700000000, { locale: "en-US", timeZone: "UTC" });
    expect(text).toContain("Nov 14, 2023");
    expect(text).toContain("10:13");
  });
});

describe("toUserMessage", () => {
  const fallback = "fallback";

  it("maps known network errors to readable messages", () => {
    expect(toUserMessage(new Error("429 Too Many Requests"), fallback)).toMatch(/busy/);
    expect(toUserMessage(new Error("Blockhash not found"), fallback)).toMatch(/expired/);
    expect(toUserMessage(new Error("Failed to fetch"), fallback)).toMatch(/reach the network/);
  });

  it("explains the rent error before the generic insufficient-funds error", () => {
    expect(
      toUserMessage(new Error("Transaction results in insufficient funds for rent"), fallback)
    ).toMatch(/minimum balance/);
    expect(toUserMessage(new Error("insufficient lamports 5"), fallback)).toMatch(/Not enough SOL/);
  });

  it("never leaks an unknown raw error message", () => {
    expect(toUserMessage(new Error("secret internal detail xyz"), fallback)).toBe(fallback);
    expect(toUserMessage(undefined, fallback)).toBe(fallback);
  });
});
