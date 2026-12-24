import { buildExplorerUrl, fromSmallestUnit, toSmallestUnit } from "./networkUtils";

// Aptos network configuration. Token addresses are placeholders, not real contracts.
const config = {
  id: "aptos",
  name: "Aptos",
  family: "move",
  nativeSymbol: "APT",
  decimals: 8,
  chainId: 1,
  rpcUrl: "https://rpc.aptos.example.test",
  explorerBaseUrl: "https://explorer.aptoslabs.com",
  blockTimeSeconds: 1,
  baseFee: "100",
  tokens: [
    { symbol: "USDC", name: "USD Coin", decimals: 6, address: "0xad7a8458f756b2a08cdc3816360fd13864955a0ead7a8458f756b2a08cdc3816" },
    { symbol: "USDT", name: "Tether USD", decimals: 6, address: "0x1add8f151a8435f5327949ac32c205871a866acf1add8f151a8435f5327949ac" },
    { symbol: "WAPT", name: "Wrapped aptos", decimals: 18, address: "0xff95ff0dfdbff09b2a9065701b08d464a0f0f4ebff95ff0dfdbff09b2a906570" },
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
