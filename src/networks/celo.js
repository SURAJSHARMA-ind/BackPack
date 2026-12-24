import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Celo network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "celo",
  name: "Celo",
  family: "evm",
  nativeSymbol: "CELO ",
  decimals: 18,
  chainId: 42220,
  rpcUrl: "https://rpc.celo.example.test",
  explorerBaseUrl: "https://celoscan.io",
  blockTimeSeconds: 5,
  baseFee: "1000000000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "0xcd6fc96cbb135cf2700135f2f29de43342990fc3" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "0x142daa1a53e252d4fc366a1524c7b78f6a42a2cd" },
    { symbol: "WCEL", name: "Wrapped celo", decimals: 18, address: "0x27767825197f4cdccf289b6c951b1ecb484fc208" },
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
