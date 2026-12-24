import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Base network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "base",
  name: "Base",
  family: "evm",
  nativeSymbol: "ETH",
  decimals: 18,
  chainId: 8453,
  rpcUrl: "https://rpc.base.example.test",
  explorerBaseUrl: "https://basescan.org",
  blockTimeSeconds: 2,
  baseFee: "1000000000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "0x4966d2a74704425404e0f65e463f24c347f600f2" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "0x48d66c0c1d9674d6f521d7abad60a6a76bf45405" },
    { symbol: "WBAS", name: "Wrapped base", decimals: 18, address: "0xe870ad14c3d3fdc89f2f1145eab0a59631541abb" },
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
