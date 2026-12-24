import { describe, expect, it } from "vitest";
import config, {
  addressUrl,
  estimateConfirmationSeconds,
  fromUnits,
  isValidAddress,
  toUnits,
  txUrl,
} from "./cardano";

describe("Cardano network", () => {
  it("accepts a well-formed address", () => {
    expect(isValidAddress("addr1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq")).toBe(true);
  });

  it("rejects malformed input", () => {
    expect(isValidAddress("")).toBe(false);
    expect(isValidAddress("!!")).toBe(false);
    expect(isValidAddress(123)).toBe(false);
  });

  it("round-trips an amount through the smallest unit", () => {
    expect(fromUnits(toUnits("1.5"))).toBe("1.5");
  });

  it("builds explorer links", () => {
    expect(txUrl("abc")).toBe(`${config.explorerBaseUrl}/tx/abc`);
    expect(addressUrl("def")).toBe(`${config.explorerBaseUrl}/address/def`);
  });

  it("estimates confirmation time from the block time", () => {
    expect(estimateConfirmationSeconds(2)).toBe(config.blockTimeSeconds * 2);
  });
});
