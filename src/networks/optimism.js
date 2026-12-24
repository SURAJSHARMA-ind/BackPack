import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Optimism network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "optimism",
  name: "Optimism",
  family: "evm",
  nativeSymbol: "ETH",
  decimals: 18,
  chainId: 10,
  rpcUrl: "https://rpc.optimism.example.test",
  explorerBaseUrl: "https://optimistic.etherscan.io",
  blockTimeSeconds: 0,
  baseFee: "1000000000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "0x8aee6150be09a0b55ebd6c828b26b551d180ab6b" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "0x5bc8456593d6495ba1fc7b6c9ccca8472f9f0f74" },
    { symbol: "WOPT", name: "Wrapped optimism", decimals: 18, address: "0xccaf6834bf9fbfa35b2f7c7e28ac1f38df047be4" },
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
