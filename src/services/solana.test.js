import { Buffer } from "buffer";
import { Keypair, SystemInstruction, SystemProgram } from "@solana/web3.js";
import { describe, expect, it } from "vitest";
import {
  buildTransferTransaction,
  explorerTxUrl,
  keypairFromHex,
  summarizeTransaction,
} from "./solana";

describe("keypairFromHex", () => {
  it("rebuilds the keypair from the hex secret key the wallet stores", () => {
    const original = Keypair.generate();
    const hex = Buffer.from(original.secretKey).toString("hex");
    expect(keypairFromHex(hex).publicKey.equals(original.publicKey)).toBe(true);
  });

  it("throws on a key of the wrong length", () => {
    expect(() => keypairFromHex("abcd")).toThrow();
  });
});

describe("buildTransferTransaction", () => {
  it("builds one system transfer with the exact amount", () => {
    const from = Keypair.generate().publicKey;
    const to = Keypair.generate().publicKey;
    const tx = buildTransferTransaction({
      from: from.toBase58(),
      to: to.toBase58(),
      lamports: 123456789n,
    });

    expect(tx.instructions).toHaveLength(1);
    const [instruction] = tx.instructions;
    expect(instruction.programId.equals(SystemProgram.programId)).toBe(true);
    const decoded = SystemInstruction.decodeTransfer(instruction);
    expect(decoded.fromPubkey.equals(from)).toBe(true);
    expect(decoded.toPubkey.equals(to)).toBe(true);
    expect(decoded.lamports).toBe(123456789n);
  });
});

describe("summarizeTransaction", () => {
  const me = Keypair.generate().publicKey;
  const other = Keypair.generate().publicKey;

  const parsed = (pre, post) => ({
    meta: { preBalances: pre, postBalances: post },
    transaction: {
      message: { accountKeys: [{ pubkey: other }, { pubkey: me }] },
    },
  });

  it("marks a balance increase as received", () => {
    expect(summarizeTransaction(parsed([5000000, 0], [3000000, 2000000]), me.toBase58())).toEqual({
      direction: "received",
      lamports: "2000000",
    });
  });

  it("marks a balance decrease as sent and includes the fee in the amount", () => {
    expect(summarizeTransaction(parsed([0, 2000000], [1000000, 995000]), me.toBase58())).toEqual({
      direction: "sent",
      lamports: "1005000",
    });
  });

  it("returns null when metadata is missing or the address is not involved", () => {
    expect(summarizeTransaction({ meta: null }, me.toBase58())).toBeNull();
    expect(summarizeTransaction(null, me.toBase58())).toBeNull();
    expect(
      summarizeTransaction(parsed([1, 1], [1, 1]), Keypair.generate().publicKey.toBase58())
    ).toBeNull();
  });
});

describe("explorerTxUrl", () => {
  it("links to the devnet explorer", () => {
    expect(explorerTxUrl("sig123")).toBe(
      "https://explorer.solana.com/tx/sig123?cluster=devnet"
    );
  });
});
