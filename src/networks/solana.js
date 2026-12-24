import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Solana network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "solana",
  name: "Solana",
  family: "solana",
  nativeSymbol: "SOL",
  decimals: 9,
  chainId: "mainnet-beta",
  rpcUrl: "https://rpc.solana.example.test",
  explorerBaseUrl: "https://explorer.solana.com",
  blockTimeSeconds: 1,
  baseFee: "5000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "So11111111111111111111111111111111111111112" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "So11111111111111111111111111111111111111112" },
    { symbol: "WSOL", name: "Wrapped solana", decimals: 18, address: "So11111111111111111111111111111111111111112" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export function isValidAddress(address) {
  if (typeof address !== "string") return false;
  return ADDRESS_PATTERN.test(address.trim());
}

export const toUnits = (amount) => toSmallestUnit(amount, config.decimals);
export const fromUnits = (units) => fromSmallestUnit(units, config.decimals);
export const txUrl = (hash) => buildExplorerUrl(config.explorerBaseUrl, "tx", hash);
export const addressUrl = (address) => buildExplorerUrl(config.explorerBaseUrl, "address", address);

export function estimateConfirmationSeconds(confirmations = 1) {
  return config.blockTimeSeconds * confirmations;
}
