import type {
  AvailableBalanceResponse,
  InvestedBalanceResponse,
  TotalBalanceResponse,
} from "../../types/dashboard/dashboardType";
import type {
  expenseCategoriesResponse,
  topExpensesResponse,
} from "../../types/economy/economyType";
import { api } from "../api";

export const getTotalBalanceFiltered = async (
  account?: string | null,
): Promise<TotalBalanceResponse> => {
  const response = await api.get<TotalBalanceResponse>(
    "/api/economy/total_balance_filtered/",
    {
      params: {
        account: account || undefined,
      },
    },
  );
  return response.data;
};

export const getInvestedBalanceFiltered = async (
  account?: string | null,
): Promise<InvestedBalanceResponse> => {
  const response = await api.get<InvestedBalanceResponse>(
    "/api/economy/invested_balance_filtered/",
    {
      params: {
        account: account || undefined,
      },
    },
  );
  return response.data;
};

export const getAvailableBalanceFiltered = async (
  account?: string | null,
): Promise<AvailableBalanceResponse> => {
  const response = await api.get<AvailableBalanceResponse>(
    "/api/economy/available_balance_filtered/",
    {
      params: {
        account: account || undefined,
      },
    },
  );
  return response.data;
};

export const getFilteredExpenseCategories = async (
  account?: string | null,
  periods?: string[],
): Promise<expenseCategoriesResponse> => {
  const response = await api.get<expenseCategoriesResponse>(
    "/api/economy/expense_categories/",
    {
      params: {
        account: account || undefined,
        periods: periods?.length ? periods.join(",") : undefined,
      },
    },
  );
  return response.data;
};

export const getTopExpensesFiltered = async (
  account?: string | null,
  periods?: string[],
): Promise<topExpensesResponse> => {
  const response = await api.get<topExpensesResponse>(
    "/api/economy/top_expenses/",
    {
      params: {
        account: account || undefined,
        periods: periods?.length ? periods.join(",") : undefined,
      },
    },
  );
  return response.data;
};
