import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// XRP Ledger network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "ripple",
  name: "XRP Ledger",
  family: "ripple",
  nativeSymbol: "XRP",
  decimals: 6,
  chainId: "mainnet",
  rpcUrl: "https://rpc.ripple.example.test",
  explorerBaseUrl: "https://livenet.xrpl.org",
  blockTimeSeconds: 4,
  baseFee: "10",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "raaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "raaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "WRIP", name: "Wrapped ripple", decimals: 18, address: "raaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^r[1-9A-HJ-NP-Za-km-z]{24,34}$/;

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
