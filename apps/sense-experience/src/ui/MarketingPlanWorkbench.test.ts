import { describe, expect, it } from "vitest";
import { calculateMarketingMetrics } from "./MarketingPlanWorkbench.js";

describe("calculateMarketingMetrics", () => {
  it("calculates ROI, CPL, conversion rate, and acquisition cost", () => {
    const result = calculateMarketingMetrics({ totalBudget: 1000, actualLeads: 100, conversions: 20, revenue: 1500 });
    expect(result.roi).toBe(50);
    expect(result.costPerLead).toBe(10);
    expect(result.conversionRate).toBe(20);
    expect(result.acquisitionCost).toBe(50);
  });

  it("does not divide by zero when no budget or leads exist", () => {
    const result = calculateMarketingMetrics({ totalBudget: 0, actualLeads: 0, conversions: 0, revenue: 0 });
    expect(result.roi).toBeNull();
    expect(result.costPerLead).toBeNull();
    expect(result.conversionRate).toBeNull();
    expect(result.acquisitionCost).toBeNull();
  });

  it("keeps negative ROI when campaign-attributed revenue is below cost", () => {
    const result = calculateMarketingMetrics({ totalBudget: 500, actualLeads: 10, conversions: 1, revenue: 100 });
    expect(result.roi).toBe(-80);
  });
});
