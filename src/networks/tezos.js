import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Tezos network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "tezos",
  name: "Tezos",
  family: "tezos",
  nativeSymbol: "XTZ",
  decimals: 6,
  chainId: "NetXdQprcVkpaWU",
  rpcUrl: "https://rpc.tezos.example.test",
  explorerBaseUrl: "https://tzkt.io",
  blockTimeSeconds: 15,
  baseFee: "400",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "tz1aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "tz1aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "WTEZ", name: "Wrapped tezos", decimals: 18, address: "tz1aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^tz[1-3][a-km-zA-HJ-NP-Z1-9]{33}$/;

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
