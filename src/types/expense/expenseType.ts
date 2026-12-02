export interface ExpectedMonthExpense {
  expected_month_expense: number;
}

export interface ExpectedFixedExpense {
  expected_fixed_expense: number;
}

export interface ExpectedVariableExpense {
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

export interface fixedExpenses {
  fixed_expenses: expenses[];
}
