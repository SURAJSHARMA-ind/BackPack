// Shared constants for sending SOL and showing transaction history.

export const LAMPORTS_PER_SOL = 1000000000n;

// Fee for a single-signature transfer on Solana. The network charges this per signature.
export const BASE_FEE_LAMPORTS = 5000n;

// This wallet only talks to devnet. Change this and the RPC URL in services/solana.js together.
export const CLUSTER = "devnet";

export const HISTORY_LIMIT = 10;
