import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// NEAR network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "near",
  name: "NEAR",
  family: "near",
  nativeSymbol: "NEAR",
  decimals: 18,
  chainId: "mainnet",
  rpcUrl: "https://rpc.near.example.test",
  explorerBaseUrl: "https://nearblocks.io",
  blockTimeSeconds: 1,
  baseFee: "100000000000000000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "alice.near" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "alice.near" },
    { symbol: "WNEA", name: "Wrapped near", decimals: 18, address: "alice.near" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^[a-z0-9][a-z0-9._-]{1,62}[a-z0-9]$/;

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
