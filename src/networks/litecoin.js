import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Litecoin network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "litecoin",
  name: "Litecoin",
  family: "litecoin",
  nativeSymbol: "LTC",
  decimals: 8,
  chainId: "mainnet",
  rpcUrl: "https://rpc.litecoin.example.test",
  explorerBaseUrl: "https://litecoinspace.org",
  blockTimeSeconds: 150,
  baseFee: "1000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "ltc1qaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "ltc1qaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "WLIT", name: "Wrapped litecoin", decimals: 18, address: "ltc1qaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^(ltc1[a-z0-9]{25,60}|[LM3][a-km-zA-HJ-NP-Z1-9]{26,33})$/;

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
