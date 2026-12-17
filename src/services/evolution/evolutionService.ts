import type {
  AllExpensesByCategoryResponse,
  AllIncomeExpenseResponse,
  AllNetGrowthResponse,
  AverageNetGrowthByAccountResponse,
  AverageSpendingByCategoryResponse,
  CalculateAverageResponse,
} from "../../types/evolution/evolutionType";
import { api } from "../api";

export async function get_all_income_expenses(
  transaction_type: "both" | "income" | "expense" = "both",
) {
  const response = await api.get<AllIncomeExpenseResponse>(
    "/api/evolution_page/all_income_expense/",
    {
      params: { transaction_type },
    },
  );

  return response.data;
}

export async function get_all_expenses_by_category() {
  const response = await api.get<AllExpensesByCategoryResponse>(
    "/api/evolution_page/all_expenses_category/",
  );

  return response.data;
}

export async function get_all_Net_Growth() {
  const response = await api.get<AllNetGrowthResponse>(
    "/api/evolution_page/all_account_growth/",
  );

  return response.data;
}

export async function get_calculate_average() {
  const response = await api.get<CalculateAverageResponse>(
    "/api/evolution_page/calculate_average/",
  );

  return response.data;
}

export async function get_average_spending_by_category() {
  const response = await api.get<AverageSpendingByCategoryResponse>(
    "/api/evolution_page/average_by_category/",
  );

  return response.data;
}

export async function get_average_growth_by_account() {
  const response = await api.get<AverageNetGrowthByAccountResponse>(
    "/api/evolution_page/average_growth_by_account/",
  );

  return response.data;
}
