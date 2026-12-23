import {
  Connection,
  Keypair,
  PublicKey,
  SystemProgram,
  Transaction,
  sendAndConfirmTransaction,
} from "@solana/web3.js";
import { Buffer } from "buffer";
import { CLUSTER } from "../utils/constants";

const apiKey = import.meta.env.VITE_API_KEY;

let connection;

// One shared connection. The RPC URL and CLUSTER must always point at the same network.
export function getConnection() {
  if (!connection) {
    connection = new Connection(
      `https://solana-devnet.g.alchemy.com/v2/${apiKey}`,
      "confirmed"
    );
  }
  return connection;
}

export function explorerTxUrl(signature) {
  return `https://explorer.solana.com/tx/${signature}?cluster=${CLUSTER}`;
}

// Wallets are stored as the hex of the 64-byte secret key (see seedGeneratorSlice).
export function keypairFromHex(secretKeyHex) {
  const bytes = Uint8Array.from(Buffer.from(secretKeyHex, "hex"));
  return Keypair.fromSecretKey(bytes);
}

export function buildTransferTransaction({ from, to, lamports }) {
  return new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: new PublicKey(from),
      toPubkey: new PublicKey(to),
      lamports,
    })
  );
}

export async function getBalanceLamports(address) {
  const lamports = await getConnection().getBalance(new PublicKey(address));
  return BigInt(lamports);
}

// Signs with the wallet's key and waits until the cluster confirms the transfer.
// Resolves with the transaction signature. Rejects if the transaction fails on chain.
export async function sendSol({ secretKeyHex, to, lamports }) {
  const keypair = keypairFromHex(secretKeyHex);
  const transaction = buildTransferTransaction({
    from: keypair.publicKey.toBase58(),
    to,
    lamports,
  });
  return sendAndConfirmTransaction(getConnection(), transaction, [keypair], {
    commitment: "confirmed",
  });
}

// How a parsed transaction changed this address's balance.
// "sent" includes the network fee, because the fee leaves the same account.
// Lamports come back as a string so they can live in Redux state.
export function summarizeTransaction(parsedTransaction, address) {
  if (!parsedTransaction?.meta) return null;
  const keys = parsedTransaction.transaction.message.accountKeys.map((key) =>
    key.pubkey.toBase58()
  );
  const index = keys.indexOf(address);
  if (index === -1) return null;

  const { preBalances, postBalances } = parsedTransaction.meta;
  const delta = BigInt(postBalances[index]) - BigInt(preBalances[index]);
  return {
    direction: delta >= 0n ? "received" : "sent",
    lamports: (delta >= 0n ? delta : -delta).toString(),
  };
}

export async function fetchRecentTransactions(address, limit) {
  const rpc = getConnection();
  const infos = await rpc.getSignaturesForAddress(new PublicKey(address), { limit });
  if (infos.length === 0) return [];

  const parsed = await rpc.getParsedTransactions(
    infos.map((info) => info.signature),
    { commitment: "confirmed", maxSupportedTransactionVersion: 0 }
  );

  return infos.map((info, i) => ({
    signature: info.signature,
    blockTime: info.blockTime ?? null,
    failed: info.err !== null,
    ...(summarizeTransaction(parsed[i], address) ?? {
      direction: "unknown",
      lamports: "0",
    }),
  }));
}
