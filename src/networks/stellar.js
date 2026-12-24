import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Stellar network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "stellar",
  name: "Stellar",
  family: "stellar",
  nativeSymbol: "XLM",
  decimals: 7,
  chainId: "Public Global Stellar Network",
  rpcUrl: "https://rpc.stellar.example.test",
  explorerBaseUrl: "https://stellar.expert/explorer/public",
  blockTimeSeconds: 5,
  baseFee: "100",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" },
    { symbol: "WSTE", name: "Wrapped stellar", decimals: 18, address: "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^G[A-Z2-7]*$/;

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
