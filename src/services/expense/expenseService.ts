import type {
  ExpectedMonthExpense,
  ExpectedFixedExpense,
  ExpectedVariableExpense,
  fixedExpenses,
} from "../../types/expense/expenseType";
import api from "../api";

export const get_expected_month_expense =
  async (): Promise<ExpectedMonthExpense> => {
    const response = await api.get<ExpectedMonthExpense>(
      `/api/expenses_page/expected_expenses/`,
    );

    return response.data;
  };

export const get_expected_fixed_expense =
  async (): Promise<ExpectedFixedExpense> => {
    const response = await api.get<ExpectedFixedExpense>(
      `/api/expenses_page/expected_fixed/`,
    );

    return response.data;
  };

export const get_expected_variable_expense =
  async (): Promise<ExpectedVariableExpense> => {
    const response = await api.get<ExpectedVariableExpense>(
      `/api/expenses_page/expected_variable/`,
    );

    return response.data;
  };

export const get_fixed_expenses = async (
  period?: string | null,
): Promise<fixedExpenses> => {
  const response = await api.get<fixedExpenses>(
    `/api/expenses_page/fixed_expenses/`,
    {
      params: {
        period: period || undefined,
      },
    },
  );

  return response.data;
};
