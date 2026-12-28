export type BudgetLine = { category: string; planned: number; actual: number };
export type FundingLine = { source: string; amount: number; status: "idea" | "requested" | "approved" | "received" };

const nonNegative = (value: number) => Number.isFinite(value) ? Math.max(0, value) : 0;

export function calculateBusinessMetrics(input: {
  budget: BudgetLine[];
  funding: FundingLine[];
  cashOnHand: number;
  monthlyIncome: number;
  monthlyOperatingCosts: number;
}) {
  const plannedCosts = input.budget.reduce((sum, line) => sum + nonNegative(line.planned), 0);
  const actualCosts = input.budget.reduce((sum, line) => sum + nonNegative(line.actual), 0);
  const fundingRequested = input.funding
    .filter((line) => line.status === "requested")
    .reduce((sum, line) => sum + nonNegative(line.amount), 0);
  const fundingApproved = input.funding
    .filter((line) => line.status === "approved")
    .reduce((sum, line) => sum + nonNegative(line.amount), 0);
  const fundingReceived = input.funding
    .filter((line) => line.status === "received")
    .reduce((sum, line) => sum + nonNegative(line.amount), 0);
  const monthlyBurn = Math.max(0, nonNegative(input.monthlyOperatingCosts) - nonNegative(input.monthlyIncome));
  const cashRunwayMonths = monthlyBurn > 0 ? nonNegative(input.cashOnHand) / monthlyBurn : null;

  return {
    plannedCosts,
    actualCosts,
    budgetVariance: actualCosts - plannedCosts,
    monthlyOperatingResult: nonNegative(input.monthlyIncome) - nonNegative(input.monthlyOperatingCosts),
    fundingRequested,
    fundingApproved,
    fundingReceived,
    monthlyBurn,
    cashRunwayMonths
  };
}
