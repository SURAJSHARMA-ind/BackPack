import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Polygon network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "polygon",
  name: "Polygon",
  family: "evm",
  nativeSymbol: "MATIC",
  decimals: 18,
  chainId: 137,
  rpcUrl: "https://rpc.polygon.example.test",
  explorerBaseUrl: "https://polygonscan.com",
  blockTimeSeconds: 2,
  baseFee: "30000000000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "0xbf53f7c10902d5182f41e94ce15f7fbf084f2781" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "0x7e10c081611806d1a7bf7fbeab9371558a2aeb42" },
    { symbol: "WPOL", name: "Wrapped polygon", decimals: 18, address: "0x0263dcda4c90e94c72d588dc393ae525b1ee0a49" },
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
