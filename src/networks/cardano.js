import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Cardano network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "cardano",
  name: "Cardano",
  family: "cardano",
  nativeSymbol: "ADA",
  decimals: 6,
  chainId: "mainnet",
  rpcUrl: "https://rpc.cardano.example.test",
  explorerBaseUrl: "http://cardanoscan.io",
  blockTimeSeconds: 20,
  baseFee: "170000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "addr1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "addr1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq" },
    { symbol: "WCAR", name: "Wrapped cardano", decimals: 18, address: "addr1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^addr1[a-z0-9]{50,110}$/;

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
