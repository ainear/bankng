import { describe, it, expect } from "vitest";
import {
  getMarketRatesData,
  setMarketRatesData,
  INITIAL_CURRENCY_RATES,
  INITIAL_GOLD_RATES,
} from "./market-rates";

describe("Market Rates Module", () => {
  it("returns initial currency and gold rates correctly", () => {
    const data = getMarketRatesData();
    expect(data.currencies).toBeDefined();
    expect(data.currencies.length).toBeGreaterThanOrEqual(10);
    expect(data.gold).toBeDefined();
    expect(data.gold.length).toBeGreaterThanOrEqual(5);
    expect(data.referenceBank).toContain("Vietcombank");
  });

  it("updates market rates dynamically via setMarketRatesData", () => {
    const customTime = "14:30";
    setMarketRatesData({
      updatedTime: customTime,
      referenceBank: "Vietcombank & DOJI",
    });

    const updated = getMarketRatesData();
    expect(updated.updatedTime).toBe(customTime);
    expect(updated.referenceBank).toBe("Vietcombank & DOJI");
  });
});
