import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// BNB Smart Chain network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "bnb",
  name: "BNB Smart Chain",
  family: "evm",
  nativeSymbol: "BNB",
  decimals: 18,
  chainId: 56,
  rpcUrl: "https://rpc.bnb.example.test",
  explorerBaseUrl: "https://bscscan.com",
  blockTimeSeconds: 3,
  baseFee: "5000000000000",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 18, address: "0x3c64127cf391c9ab6fa5094d53326e404374295a" },
    { symbol: "USDT", name: "Tether USD", decimals: 18, address: "0xb8225d97792897c1733e55336a291d596d27bc8b" },
    { symbol: "WBNB", name: "Wrapped bnb", decimals: 18, address: "0x1175cf9a50f05574549b81add36370b16d509ace" },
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
