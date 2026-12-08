export interface ExpectedMonthIncomeResponse {
  expected_month_income: number;
}

export interface ExpectedFixedIncomeResponse {
  expected_fixed_income: number;
}

export interface ExpectedVariableIncomeResponse {
  expected_variable_income: number;
}

export interface incomes {
  origin: string;
  type: string;
  category: string;
  date: string;
  amount: number;
  account_name: string;
}

export interface IncomeListResponse {
  income_list: incomes[];
}
