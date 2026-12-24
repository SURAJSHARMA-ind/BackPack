import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Sui network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "sui",
  name: "Sui",
  family: "move",
  nativeSymbol: "SUI",
  decimals: 9,
  chainId: "sui-mainnet",
  rpcUrl: "https://rpc.sui.example.test",
  explorerBaseUrl: "https://suiscan.xyz",
  blockTimeSeconds: 1,
  baseFee: "1000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "0x25f9e6e0a53549dc292d904a6e854a8f30bc39ad25f9e6e0a53549dc292d904a" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "0x06b5ce161c9f6f403378199e01ab6c0eb4748bba06b5ce161c9f6f403378199e" },
    { symbol: "WSUI", name: "Wrapped sui", decimals: 18, address: "0xa465829602a685d4e5f9b3c2953f5bbb4111639aa465829602a685d4e5f9b3c2" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^0x[a-f0-9]{64}$/;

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
