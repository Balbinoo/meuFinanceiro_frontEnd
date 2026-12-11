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

export interface investments {
  name: string;
  type: string;
  invested: number;
  account_name: string;
}

export interface InvesmentsListResponse {
  investments_list: investments[];
}

export interface InvestmentTypesResponse {
  investment_type_list: string[];
}

export interface TotalInvestedResponse {
  total_invested: number;
}

export interface byType {
  type: string;
  invested: number;
}

export interface InvestmentListByTypeResponse {
  investments_list_by_type: byType[];
}

export interface byAccount {
  account_name: string;
  invested: number;
}

export interface InvestmentListByAccountResponse {
  investments_list_by_account: byAccount[];
}

export interface IncomeTotalFixedVariableResponse {
  total: number;
  fixed: number;
  variable: number;
}
