import { toCsv } from "../lib/csv";
import { fromSmallestUnit } from "../networks/networkUtils";

export function portfolioCsv(rows) {
  const headers = ["symbol", "network", "balance", "valueUsd", "share"];
  return toCsv(
    headers,
    rows.map((row) => ({
      symbol: row.symbol,
      network: row.networkId,
      balance: fromSmallestUnit(row.units, row.decimals),
      valueUsd: row.valueUsd.toFixed(2),
      share: row.share.toFixed(1),
    }))
  );
}

export function activityCsv(items) {
  const headers = ["time", "network", "direction", "hash", "memo"];
  return toCsv(
    headers,
    items.map((item) => ({
      time: new Date(item.time * 1000).toISOString(),
      network: item.networkId,
      direction: item.direction,
      hash: item.hash,
      memo: item.memo,
    }))
  );
}

export function downloadFile(filename, content, mime = "text/csv") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
