import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Fantom network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "fantom",
  name: "Fantom",
  family: "evm",
  nativeSymbol: "FTM",
  decimals: 18,
  chainId: 250,
  rpcUrl: "https://rpc.fantom.example.test",
  explorerBaseUrl: "https://ftmscan.com",
  blockTimeSeconds: 1,
  baseFee: "10000000000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "0x4079f26d83d02fa7e1f59ea7b23435eda94cc7b4" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "0x43412dbfa1a1a900962f3f42e1779db6e2772188" },
    { symbol: "WFAN", name: "Wrapped fantom", decimals: 18, address: "0x73a81ff3d58662ec7ddf3adb74743ed67f972c1b" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^0x[a-fA-F0-9]{40}$/;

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
