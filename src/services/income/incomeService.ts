import type {
  ExpectedMonthIncomeResponse,
  ExpectedFixedIncomeResponse,
  ExpectedVariableIncomeResponse,
  IncomeListResponse,
} from "../../types/income/incomeType";

import api from "../api";

export const get_expected_month_income =
  async (): Promise<ExpectedMonthIncomeResponse> => {
    const response = await api.get<ExpectedMonthIncomeResponse>(
      `/api/income_page/expected_incomes/`,
    );

    return response.data;
  };

export const get_expected_fixed_income =
  async (): Promise<ExpectedFixedIncomeResponse> => {
    const response = await api.get<ExpectedFixedIncomeResponse>(
      `/api/income_page/expected_fixed/`,
    );

    return response.data;
  };

export const get_expected_variable_income =
  async (): Promise<ExpectedVariableIncomeResponse> => {
    const response = await api.get<ExpectedVariableIncomeResponse>(
      `/api/income_page/expected_variable/`,
    );

    return response.data;
  };

export const get_income_list = async (
  period?: string | null,
): Promise<IncomeListResponse> => {
  const response = await api.get<IncomeListResponse>(
    `/api/income_page/income_list/`,
    {
      params: {
        period: period || undefined,
      },
    },
  );

  return response.data;
};
