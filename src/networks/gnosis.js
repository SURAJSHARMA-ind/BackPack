import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Gnosis network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "gnosis",
  name: "Gnosis",
  family: "evm",
  nativeSymbol: "XDAI",
  decimals: 18,
  chainId: 100,
  rpcUrl: "https://rpc.gnosis.example.test",
  explorerBaseUrl: "https://gnosisscan.io",
  blockTimeSeconds: 5,
  baseFee: "1000000000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "0x63f7e92368e27c214786ac1a25013bce2d052f60" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "0x1b192d63befe5dea35e2bc19fab21abe5f1e9c7a" },
    { symbol: "WGNO", name: "Wrapped gnosis", decimals: 18, address: "0xd41824154263038be572817edfff57ec1f84608b" },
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
