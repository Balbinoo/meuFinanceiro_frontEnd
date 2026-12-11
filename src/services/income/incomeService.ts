import type {
  ExpectedMonthIncomeResponse,
  ExpectedFixedIncomeResponse,
  ExpectedVariableIncomeResponse,
  IncomeListResponse,
  InvesmentsListResponse,
  InvestmentTypesResponse,
  TotalInvestedResponse,
  InvestmentListByTypeResponse,
  InvestmentListByAccountResponse,
  IncomeTotalFixedVariableResponse,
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

export const get_investments_list = async (
  account?: string | null,
  type?: string | null,
): Promise<InvesmentsListResponse> => {
  const response = await api.get<InvesmentsListResponse>(
    `/api/income_page/investments_list/`,
    {
      params: {
        account: account || undefined,
        type: type || undefined,
      },
    },
  );
  return response.data;
};

export const get_investment_types =
  async (): Promise<InvestmentTypesResponse> => {
    const reponse = await api.get<InvestmentTypesResponse>(
      `/api/income_page/investment_types/`,
    );
    return reponse.data;
  };

export const get_total_invested = async (): Promise<TotalInvestedResponse> => {
  const reponse = await api.get<TotalInvestedResponse>(
    `/api/income_page/total_invested/`,
  );
  return reponse.data;
};

export const get_investments_list_by_type =
  async (): Promise<InvestmentListByTypeResponse> => {
    const response = await api.get<InvestmentListByTypeResponse>(
      `/api/income_page/investments_list_by_type/`,
    );
    return response.data;
  };

export const get_investments_list_by_account =
  async (): Promise<InvestmentListByAccountResponse> => {
    const response = await api.get<InvestmentListByAccountResponse>(
      `/api/income_page/investments_list_by_account/`,
    );
    return response.data;
  };

export const get_income_total_fixed_variable =
  async (): Promise<IncomeTotalFixedVariableResponse> => {
    const response = await api.get<IncomeTotalFixedVariableResponse>(
      `/api/income_page/income_total_fixed_variable/`,
    );
    return response.data;
  };
