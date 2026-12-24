import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Algorand network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "algorand",
  name: "Algorand",
  family: "algorand",
  nativeSymbol: "ALGO",
  decimals: 6,
  chainId: "mainnet-v1.0",
  rpcUrl: "https://rpc.algorand.example.test",
  explorerBaseUrl: "https://allo.info",
  blockTimeSeconds: 3,
  baseFee: "1000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" },
    { symbol: "WALG", name: "Wrapped algorand", decimals: 18, address: "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^[A-Z2-7]{58}$/;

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
