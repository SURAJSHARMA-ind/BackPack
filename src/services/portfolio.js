import { fromSmallestUnit } from "../networks/networkUtils";

// USD value of a balance held in the smallest unit of an asset.
export function valueOf(units, decimals, priceUsd) {
  return Number(fromSmallestUnit(units, decimals)) * priceUsd;
}

// Combine holdings with a { SYMBOL: priceUsd } map into rows with value and share of the total.
export function summarize(holdings, prices) {
  const rows = holdings.map((holding) => ({
    ...holding,
    valueUsd: valueOf(holding.units, holding.decimals, prices[holding.symbol] ?? 0),
  }));
  const total = rows.reduce((sum, row) => sum + row.valueUsd, 0);
  return {
    total,
    rows: rows.map((row) => ({ ...row, share: (row.valueUsd / total) * 100 })),
  };
}

export function largestHolding(rows) {
  return rows.reduce((max, row) => (row.valueUsd > max.valueUsd ? row : max));
}

export function percentChange(current, previous) {
  return ((current - previous) / previous) * 100;
}

export function hideSmallBalances(rows, thresholdUsd = 1) {
  return rows.filter((row) => row.valueUsd >= thresholdUsd);
}
