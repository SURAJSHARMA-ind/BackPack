import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Cosmos Hub network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "cosmos",
  name: "Cosmos Hub",
  family: "cosmos",
  nativeSymbol: "ATOM",
  decimals: 6,
  chainId: "cosmoshub-4",
  rpcUrl: "https://rpc.cosmos.example.test",
  explorerBaseUrl: "https://www.mintscan.io/cosmos",
  blockTimeSeconds: 6,
  baseFee: "2500",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "cosmos1aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "cosmos1aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "WCOS", name: "Wrapped cosmos", decimals: 18, address: "cosmos1aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^cosmos1[a-z0-9]{38}$/;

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
