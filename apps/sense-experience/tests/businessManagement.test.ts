import { describe, expect, it } from "vitest";
import { calculateBusinessMetrics } from "../src/businessManagement.js";

describe("SENSE business management metrics", () => {
  it("keeps requested and approved funding out of received funding", () => {
    const result = calculateBusinessMetrics({
      budget: [{ category: "operations", planned: 100, actual: 80 }],
      funding: [
        { source: "grant A", amount: 500, status: "requested" },
        { source: "grant B", amount: 250, status: "approved" },
        { source: "sales", amount: 75, status: "received" }
      ],
      cashOnHand: 200, monthlyIncome: 20, monthlyOperatingCosts: 70
    });
    expect(result.fundingRequested).toBe(500);
    expect(result.fundingApproved).toBe(250);
    expect(result.fundingReceived).toBe(75);
    expect(result.plannedCosts).toBe(100);
    expect(result.actualCosts).toBe(80);
    expect(result.budgetVariance).toBe(-20);
    expect(result.monthlyBurn).toBe(50);
    expect(result.cashRunwayMonths).toBe(4);
    expect(result.monthlyOperatingResult).toBe(-50);
  });

  it("does not invent a runway when there is no monthly burn", () => {
    const result = calculateBusinessMetrics({
      budget: [], funding: [], cashOnHand: 0, monthlyIncome: 100, monthlyOperatingCosts: 50
    });
    expect(result.monthlyBurn).toBe(0);
    expect(result.cashRunwayMonths).toBeNull();
  });

  it("normalizes negative and invalid numeric values to zero", () => {
    const result = calculateBusinessMetrics({
      budget: [{ category: "x", planned: -5, actual: Number.NaN }],
      funding: [{ source: "x", amount: -10, status: "received" }],
      cashOnHand: -20, monthlyIncome: 0, monthlyOperatingCosts: -1
    });
    expect(result.plannedCosts).toBe(0);
    expect(result.actualCosts).toBe(0);
    expect(result.fundingReceived).toBe(0);
    expect(result.cashRunwayMonths).toBeNull();
  });
});
