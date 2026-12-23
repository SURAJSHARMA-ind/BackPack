import { LAMPORTS_PER_SOL } from "./constants";

// "5Zk3...9xQ2" style label for long addresses and signatures.
export function shortenAddress(value, chars = 4) {
  if (!value) return "";
  if (value.length <= chars * 2 + 3) return value;
  return `${value.slice(0, chars)}...${value.slice(-chars)}`;
}

// Lamports (bigint, number or numeric string) to a SOL string without float rounding.
// 1500000000 -> "1.5", 5000 -> "0.000005", 2000000000 -> "2".
export function formatLamports(lamports) {
  const value = BigInt(lamports);
  const sign = value < 0n ? "-" : "";
  const abs = value < 0n ? -value : value;
  const whole = abs / LAMPORTS_PER_SOL;
  const fraction = (abs % LAMPORTS_PER_SOL)
    .toString()
    .padStart(9, "0")
    .replace(/0+$/, "");
  return fraction ? `${sign}${whole}.${fraction}` : `${sign}${whole}`;
}

// blockTime is seconds since the epoch, or null while the cluster has not recorded one.
export function formatBlockTime(blockTime, { locale, timeZone } = {}) {
  if (blockTime === null || blockTime === undefined) return "Pending";
  return new Date(blockTime * 1000).toLocaleString(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  });
}
