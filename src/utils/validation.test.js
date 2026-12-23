import { Keypair } from "@solana/web3.js";
import { describe, expect, it } from "vitest";
import {
  checkSufficientFunds,
  isValidSolanaAddress,
  parseSolAmount,
  validateSendForm,
} from "./validation";

const address = () => Keypair.generate().publicKey.toBase58();

describe("isValidSolanaAddress", () => {
  it("accepts a real address, with surrounding whitespace", () => {
    const value = address();
    expect(isValidSolanaAddress(value)).toBe(true);
    expect(isValidSolanaAddress(`  ${value}\n`)).toBe(true);
  });

  it("rejects empty, non-string, too short and non-base58 input", () => {
    expect(isValidSolanaAddress("")).toBe(false);
    expect(isValidSolanaAddress(undefined)).toBe(false);
    expect(isValidSolanaAddress(12345)).toBe(false);
    expect(isValidSolanaAddress("abc")).toBe(false);
    // "0" is not in the base58 alphabet.
    expect(isValidSolanaAddress("0".repeat(32))).toBe(false);
  });
});

describe("parseSolAmount", () => {
  it("converts to lamports without float rounding", () => {
    expect(parseSolAmount("1")).toEqual({ lamports: 1000000000n });
    expect(parseSolAmount("1.5")).toEqual({ lamports: 1500000000n });
    expect(parseSolAmount("0.1")).toEqual({ lamports: 100000000n });
    expect(parseSolAmount("0.000000001")).toEqual({ lamports: 1n });
    expect(parseSolAmount(" 2 ")).toEqual({ lamports: 2000000000n });
  });

  it("rejects zero, empty and malformed amounts", () => {
    for (const bad of ["", "   ", "0", "0.0", "-1", "1e3", "abc", ".5", "1,5", "1.2.3"]) {
      expect(parseSolAmount(bad).error, `input: ${JSON.stringify(bad)}`).toBeTruthy();
    }
  });

  it("rejects more than 9 decimal places", () => {
    expect(parseSolAmount("1.0000000001").error).toMatch(/9 decimal/);
  });
});

describe("checkSufficientFunds", () => {
  it("passes when the balance covers amount plus the fee exactly", () => {
    expect(checkSufficientFunds(995000n, 1000000n)).toEqual({});
  });

  it("fails when the fee pushes the total over the balance", () => {
    expect(checkSufficientFunds(996000n, 1000000n).error).toMatch(/Not enough SOL/);
  });
});

describe("validateSendForm", () => {
  const sender = address();
  const to = address();
  const base = { to, amountSol: "0.5", balanceLamports: 2000000000n, senderAddress: sender };

  it("returns lamports for a valid form", () => {
    expect(validateSendForm(base)).toEqual({ lamports: 500000000n });
  });

  it("rejects an invalid recipient", () => {
    expect(validateSendForm({ ...base, to: "nope" }).error).toMatch(/valid Solana address/);
  });

  it("rejects sending to your own address", () => {
    expect(validateSendForm({ ...base, to: sender }).error).toMatch(/own address/);
  });

  it("rejects an amount larger than the balance", () => {
    expect(validateSendForm({ ...base, amountSol: "5" }).error).toMatch(/Not enough SOL/);
  });

  it("skips the balance check when the balance is unknown", () => {
    expect(validateSendForm({ ...base, amountSol: "5", balanceLamports: null })).toEqual({
      lamports: 5000000000n,
    });
  });
});
