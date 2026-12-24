import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Ethereum network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "ethereum",
  name: "Ethereum",
  family: "evm",
  nativeSymbol: "ETH",
  decimals: 18,
  chainId: 1,
  rpcUrl: "https://rpc.ethereum.example.test",
  explorerBaseUrl: "https://etherscan.io",
  blockTimeSeconds: 12,
  baseFee: "21000000000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "0x0ac50f69275e3a11cff9219495f43035913ce270" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "0x6caddc434c6363580510c1736e306deed32d08d0" },
    { symbol: "WETH", name: "Wrapped ethereum", decimals: 18, address: "0x92813af56cb943b5677c706047b1a75beb862674" },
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
