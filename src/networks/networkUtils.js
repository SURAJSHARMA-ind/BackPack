// Amount conversion and explorer URL helpers shared by every network module.
const AMOUNT_PATTERN = /^\d+(\.\d+)?$/;

// "1.5" with 6 decimals -> 1500000n. Works on the string so no float rounding can creep in.
export function toSmallestUnit(amount, decimals) {
  const text = String(amount).trim();
  if (!AMOUNT_PATTERN.test(text)) {
    throw new Error(`Invalid amount: ${text}`);
  }
  const [whole, fraction = ""] = text.split(".");
  if (fraction.length > decimals) {
    throw new Error(`Too many decimal places (max ${decimals})`);
  }
  return BigInt(whole) * 10n ** BigInt(decimals) + BigInt(fraction.padEnd(decimals, "0") || "0");
}

// 1500000n with 6 decimals -> "1.5". Trailing zeros are dropped.
export function fromSmallestUnit(units, decimals) {
  const value = BigInt(units);
  const sign = value < 0n ? "-" : "";
  const abs = value < 0n ? -value : value;
  const base = 10n ** BigInt(decimals);
  const whole = abs / base;
  const fraction = (abs % base).toString().padStart(decimals, "0").replace(/0+$/, "");
  return fraction ? `${sign}${whole}.${fraction}` : `${sign}${whole}`;
}

export function buildExplorerUrl(baseUrl, kind, value) {
  return `${baseUrl.replace(/\/+$/, "")}/${kind}/${encodeURIComponent(value)}`;
}
