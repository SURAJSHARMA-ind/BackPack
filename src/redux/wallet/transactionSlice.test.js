import { configureStore } from "@reduxjs/toolkit";
import { Keypair } from "@solana/web3.js";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../services/solana", () => ({
  fetchRecentTransactions: vi.fn(),
  getBalanceLamports: vi.fn(),
  sendSol: vi.fn(),
}));

import {
  fetchRecentTransactions,
  getBalanceLamports,
  sendSol,
} from "../../services/solana";
import reducer, { loadHistory, resetSend, sendSolTransfer } from "./transactionSlice";

const SOL = 1000000000n;
const sender = Keypair.generate().publicKey.toBase58();
const recipient = Keypair.generate().publicKey.toBase58();
const privateKey = "ab".repeat(64);

function makeStore() {
  return configureStore({
    reducer: {
      seedGenerator: () => ({ wallets: [{ publicKey: sender, privateKey }] }),
      navigator: () => ({ wallet: 0 }),
      transactions: reducer,
    },
  });
}

function deferred() {
  let resolve;
  const promise = new Promise((r) => {
    resolve = r;
  });
  return { promise, resolve };
}

beforeEach(() => {
  vi.resetAllMocks();
});

describe("sendSolTransfer", () => {
  it("sends with the selected wallet's key and stores the signature", async () => {
    getBalanceLamports.mockResolvedValue(2n * SOL);
    sendSol.mockResolvedValue("sig123");
    const store = makeStore();

    await store.dispatch(sendSolTransfer({ to: ` ${recipient} `, amountSol: "0.5" }));

    expect(sendSol).toHaveBeenCalledWith({
      secretKeyHex: privateKey,
      to: recipient,
      lamports: 500000000n,
    });
    const state = store.getState().transactions;
    expect(state.sendStatus).toBe("succeeded");
    expect(state.lastSignature).toBe("sig123");
  });

  it("rejects an invalid address without sending", async () => {
    getBalanceLamports.mockResolvedValue(2n * SOL);
    const store = makeStore();

    await store.dispatch(sendSolTransfer({ to: "nope", amountSol: "0.5" }));

    expect(sendSol).not.toHaveBeenCalled();
    const state = store.getState().transactions;
    expect(state.sendStatus).toBe("failed");
    expect(state.sendError).toBe("Enter a valid Solana address.");
  });

  it("rejects an amount above the fresh balance without sending", async () => {
    getBalanceLamports.mockResolvedValue(SOL / 10n);
    const store = makeStore();

    await store.dispatch(sendSolTransfer({ to: recipient, amountSol: "1" }));

    expect(sendSol).not.toHaveBeenCalled();
    expect(store.getState().transactions.sendError).toMatch(/Not enough SOL/);
  });

  it("shows a readable message instead of the raw network error", async () => {
    getBalanceLamports.mockResolvedValue(2n * SOL);
    sendSol.mockRejectedValue(new Error("429 Too Many Requests: api-key=SECRET"));
    const store = makeStore();

    await store.dispatch(sendSolTransfer({ to: recipient, amountSol: "0.5" }));

    const { sendError } = store.getState().transactions;
    expect(sendError).toMatch(/network is busy/);
    expect(sendError).not.toContain("SECRET");
  });

  it("ignores a second send while one is in flight", async () => {
    const pending = deferred();
    getBalanceLamports.mockResolvedValue(2n * SOL);
    sendSol.mockReturnValue(pending.promise);
    const store = makeStore();

    const first = store.dispatch(sendSolTransfer({ to: recipient, amountSol: "0.5" }));
    const second = await store.dispatch(sendSolTransfer({ to: recipient, amountSol: "0.5" }));
    expect(second.meta.condition).toBe(true);

    pending.resolve("sig-once");
    await first;
    expect(sendSol).toHaveBeenCalledTimes(1);
  });

  it("resetSend clears the previous result", async () => {
    getBalanceLamports.mockResolvedValue(2n * SOL);
    sendSol.mockResolvedValue("sig123");
    const store = makeStore();
    await store.dispatch(sendSolTransfer({ to: recipient, amountSol: "0.5" }));

    store.dispatch(resetSend());

    expect(store.getState().transactions).toMatchObject({
      sendStatus: "idle",
      sendError: null,
      lastSignature: null,
    });
  });
});

describe("loadHistory", () => {
  const item = (signature) => ({
    signature,
    blockTime: 1700000000,
    failed: false,
    direction: "received",
    lamports: "1000",
  });

  it("stores the loaded transactions", async () => {
    fetchRecentTransactions.mockResolvedValue([item("a"), item("b")]);
    const store = makeStore();

    await store.dispatch(loadHistory(sender));

    const state = store.getState().transactions;
    expect(state.historyStatus).toBe("succeeded");
    expect(state.history.map((tx) => tx.signature)).toEqual(["a", "b"]);
  });

  it("reports a friendly error when loading fails", async () => {
    fetchRecentTransactions.mockRejectedValue(new Error("Failed to fetch"));
    const store = makeStore();

    await store.dispatch(loadHistory(sender));

    const state = store.getState().transactions;
    expect(state.historyStatus).toBe("failed");
    expect(state.historyError).toMatch(/reach the network/);
  });

  it("ignores a slow response that a newer request has overtaken", async () => {
    const slow = deferred();
    const fast = deferred();
    fetchRecentTransactions.mockReturnValueOnce(slow.promise).mockReturnValueOnce(fast.promise);
    const store = makeStore();

    const first = store.dispatch(loadHistory("wallet-1"));
    const second = store.dispatch(loadHistory("wallet-2"));
    fast.resolve([item("from-wallet-2")]);
    await second;
    slow.resolve([item("from-wallet-1")]);
    await first;

    expect(store.getState().transactions.history.map((tx) => tx.signature)).toEqual([
      "from-wallet-2",
    ]);
  });
});
