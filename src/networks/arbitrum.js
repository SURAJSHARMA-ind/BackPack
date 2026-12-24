import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Arbitrum One network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "arbitrum",
  name: "Arbitrum One",
  family: "evm",
  nativeSymbol: "ETH",
  decimals: 18,
  chainId: 42161,
  rpcUrl: "https://rpc.arbitrum.example.test",
  explorerBaseUrl: "https://arbiscan.io",
  blockTimeSeconds: 1,
  baseFee: "1000000000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 18, address: "0x7dbf30021e30d064bd06bde3ee3102bbe8b680f0" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "0xd99df7038e43d344004226b4c215e9f5b7923f84" },
    { symbol: "WARB", name: "Wrapped arbitrum", decimals: 18, address: "0xb8ecf515090ef261be6f8c292cb3e19aa3447782" },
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
