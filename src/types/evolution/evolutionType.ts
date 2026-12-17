export interface AllIncomeExpenseResponse {
  income: [string, number][];
  expenses: [string, number][];
}

export interface ExpenseCategoryData {
  category: string;
  data: [string, number][];
}

export interface AllExpensesByCategoryResponse {
  expenses_by_category: ExpenseCategoryData[];
}

export interface NetGrowthData {
  account_id: number;
  account_name: string;
  data: [string, number][];
}

export interface AllNetGrowthResponse {
  net_growth: NetGrowthData[];
}

export interface CalculateAverageResponse {
  average_monthly_income: 7879.17;
  average_monthly_expenses: 1794.79;
  average_monthly_savings: 6084.38;
  saving_rate: 77.22;
}

export interface AverageByCategory {
  category: string;
  average_spending: number;
}

export interface AverageSpendingByCategoryResponse {
  average_spending_by_category: AverageByCategory[];
}

export interface GrowthByAccount {
  account_name: string;
  average_growth: number;
}

export interface AverageNetGrowthByAccountResponse {
  average_net_growth_by_account: GrowthByAccount[];
}
