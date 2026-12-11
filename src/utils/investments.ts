import type { investments } from "../types/income/incomeType";

export function sumTotalInvested(investmentsList: investments[]) {
  return (
    investmentsList?.reduce(
      (total, investment) => total + investment.invested,
      0,
    ) ?? 0
  );
}
