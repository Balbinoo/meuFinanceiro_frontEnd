import type {
  ExpectedMonthExpenseResponse,
  ExpectedFixedExpenseResponse,
  ExpectedVariableExpenseResponse,
  FixedExpensesResponse,
  ExpenseByCategoryResponse,
  VariableExpensesChartResponse,
} from "../../types/expense/expenseType";
import api from "../api";

export const get_expected_month_expense =
  async (): Promise<ExpectedMonthExpenseResponse> => {
    const response = await api.get<ExpectedMonthExpenseResponse>(
      `/api/expenses_page/expected_expenses/`,
    );

    return response.data;
  };

export const get_expected_fixed_expense =
  async (): Promise<ExpectedFixedExpenseResponse> => {
    const response = await api.get<ExpectedFixedExpenseResponse>(
      `/api/expenses_page/expected_fixed/`,
    );

    return response.data;
  };

export const get_expected_variable_expense =
  async (): Promise<ExpectedVariableExpenseResponse> => {
    const response = await api.get<ExpectedVariableExpenseResponse>(
      `/api/expenses_page/expected_variable/`,
    );

    return response.data;
  };

export const get_fixed_expenses = async (
  period?: string | null,
): Promise<FixedExpensesResponse> => {
  const response = await api.get<FixedExpensesResponse>(
    `/api/expenses_page/fixed_expenses/`,
    {
      params: {
        period: period || undefined,
      },
    },
  );

  return response.data;
};

export const get_expenses_by_category =
  async (): Promise<ExpenseByCategoryResponse> => {
    const response = await api.get<ExpenseByCategoryResponse>(
      `/api/expenses_page/expenses_by_category/`,
    );

    return response.data;
  };

export const get_variable_expenses =
  async (): Promise<VariableExpensesChartResponse> => {
    const response = await api.get<VariableExpensesChartResponse>(
      `/api/expenses_page/variable_expenses/`,
    );
    return response.data;
  };
