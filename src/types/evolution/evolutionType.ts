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
