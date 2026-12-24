import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Bitcoin network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "bitcoin",
  name: "Bitcoin",
  family: "bitcoin",
  nativeSymbol: "BTC",
  decimals: 6,
  chainId: "mainnet",
  rpcUrl: "https://rpc.bitcoin.example.test",
  explorerBaseUrl: "https://mempool.space",
  blockTimeSeconds: 600,
  baseFee: "1000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" },
    { symbol: "WBIT", name: "Wrapped bitcoin", decimals: 18, address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^(bc1[a-z0-9]{25,60}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})$/;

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
