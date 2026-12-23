import { PublicKey } from "@solana/web3.js";
import { BASE_FEE_LAMPORTS, LAMPORTS_PER_SOL } from "./constants";
import { formatLamports } from "./format";

const MIN_ADDRESS_LENGTH = 32;
const MAX_ADDRESS_LENGTH = 44;
const AMOUNT_PATTERN = /^\d+(\.\d{1,9})?$/;

export function isValidSolanaAddress(address) {
  if (typeof address !== "string") return false;
  const trimmed = address.trim();
  if (trimmed.length < MIN_ADDRESS_LENGTH || trimmed.length > MAX_ADDRESS_LENGTH) {
    return false;
  }
  try {
    // The constructor checks the base58 alphabet and that the decoded key is 32 bytes.
    new PublicKey(trimmed);
    return true;
  } catch {
    return false;
  }
}

// Parse a SOL amount typed by a person into lamports.
// Works on the string, not on floats, so 0.1 + 0.2 style rounding can't change what is sent.
// Returns { lamports } (bigint) or { error }.
export function parseSolAmount(input) {
  const text = String(input ?? "").trim();
  if (text === "") return { error: "Enter an amount." };
  if (!AMOUNT_PATTERN.test(text)) {
    return { error: "Use digits only, with up to 9 decimal places." };
  }
  const [whole, fraction = ""] = text.split(".");
  const lamports = BigInt(whole) * LAMPORTS_PER_SOL + BigInt(fraction.padEnd(9, "0"));
  if (lamports === 0n) return { error: "Amount must be greater than 0." };
  return { lamports };
}

// The sender pays the network fee on top of the amount.
export function checkSufficientFunds(amountLamports, balanceLamports) {
  const needed = amountLamports + BASE_FEE_LAMPORTS;
  if (needed > balanceLamports) {
    return {
      error: `Not enough SOL. You need ${formatLamports(needed)} SOL (amount plus a ${formatLamports(BASE_FEE_LAMPORTS)} SOL network fee) and have ${formatLamports(balanceLamports)} SOL.`,
    };
  }
  return {};
}

// Full check of the send form. balanceLamports may be null when the balance could not be loaded;
// the network still rejects an overdraft, so the check is skipped rather than blocking the user.
// Returns { lamports } (bigint) or { error }.
export function validateSendForm({ to, amountSol, balanceLamports, senderAddress }) {
  if (!isValidSolanaAddress(to)) {
    return { error: "Enter a valid Solana address." };
  }
  if (to.trim() === senderAddress) {
    return { error: "You can't send SOL to your own address." };
  }
  const parsed = parseSolAmount(amountSol);
  if (parsed.error) return parsed;
  if (balanceLamports !== null && balanceLamports !== undefined) {
    const funds = checkSufficientFunds(parsed.lamports, balanceLamports);
    if (funds.error) return funds;
  }
  return { lamports: parsed.lamports };
}
