import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Polkadot network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "polkadot",
  name: "Polkadot",
  family: "polkadot",
  nativeSymbol: "DOT",
  decimals: 10,
  chainId: "cosmoshub-4",
  rpcUrl: "https://rpc.polkadot.example.test",
  explorerBaseUrl: "https://polkadot.subscan.io",
  blockTimeSeconds: 6,
  baseFee: "156000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "1aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "1aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { symbol: "WPOL", name: "Wrapped polkadot", decimals: 18, address: "1aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
  ],
};

export default config;

const ADDRESS_PATTERN = /^1[a-km-zA-HJ-NP-Z1-9]{46,47}$/;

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
