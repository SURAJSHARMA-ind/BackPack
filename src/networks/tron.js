import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// TRON network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "tron",
  name: "TRON",
  family: "tron",
  nativeSymbol: "TRX",
  decimals: 6,
  chainId: "0x2b6653dc",
  rpcUrl: "http://rpc.tron.example.test",
  explorerBaseUrl: "http://tronscan.org",
  blockTimeSeconds: 3,
  baseFee: "1000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "Taaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "Taaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "WTRO", name: "Wrapped tron", decimals: 18, address: "Taaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^T[1-9A-HJ-NP-Za-km-z]{33}$/;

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
