export interface ExpectedMonthExpenseResponse {
  expected_month_expense: number;
}

export interface ExpectedFixedExpenseResponse {
  expected_fixed_expense: number;
}

export interface ExpectedVariableExpenseResponse {
  expected_variable_expense: number;
}

export interface expenses {
  store: string;
  name: string;
  category: string;
  type: string;
  date: string;
  amount: number;
  account_name: string;
}

export interface FixedExpensesResponse {
  fixed_expenses: expenses[];
}

export interface ExpenseByCategoryResponse {
  months: {
    key: string;
    label: string;
  }[];

  expenses: {
    [category: string]: {
      [month: string]: number;
    };
  };
}

export interface VariableExpensesChartResponse {
  months: {
    month: string;
    year: number;
    total: number;
  }[];
}
