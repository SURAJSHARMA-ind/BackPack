import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Avalanche C-Chain network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "avalanche",
  name: "Avalanche C-Chain",
  family: "evm",
  nativeSymbol: "AVAX",
  decimals: 18,
  chainId: 43114,
  rpcUrl: "https://rpc.avalanche.example.test",
  explorerBaseUrl: "https://snowtrace.io",
  blockTimeSeconds: 2,
  baseFee: "25000000000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "0x92941edfcf23e0caed7c807ec38a78babc6328e5" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "0xb8576136b143baaf00b6b04cde2e328018b793ae" },
    { symbol: "WAVA", name: "Wrapped avalanche", decimals: 18, address: "0x6f94cb8c99e2e18057483c51e0f5e67970311095" },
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
