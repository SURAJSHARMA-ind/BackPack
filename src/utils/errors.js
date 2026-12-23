// Map low-level RPC and network errors to messages a person can act on.
// The raw error text is never shown: it can contain request details we don't want on screen.
const KNOWN_ERRORS = [
  [
    /insufficient funds for rent/i,
    "This transfer would leave an account below the minimum balance Solana requires. Send a larger amount, or send your whole balance.",
  ],
  [
    /insufficient (funds|lamports)/i,
    "Not enough SOL to cover the amount and the network fee.",
  ],
  [
    /429|too many requests|rate limit/i,
    "The network is busy. Wait a moment and try again.",
  ],
  [
    /blockhash not found|block height exceeded|has expired|expired/i,
    "The transaction expired before it was confirmed. Try again.",
  ],
  [
    /failed to fetch|network ?error|timed? ?out|timeout/i,
    "Could not reach the network. Check your connection and try again.",
  ],
];

export function toUserMessage(error, fallback) {
  const text = error instanceof Error ? error.message : String(error ?? "");
  const match = KNOWN_ERRORS.find(([pattern]) => pattern.test(text));
  return match ? match[1] : fallback;
}
