import { api } from "../api";

export async function get_all_income_expenses(
  transaction_type: "both" | "income" | "expense" = "both",
) {
  const response = await api.get("/api/evolution_page/all_income_expense/", {
    params: { transaction_type },
  });

  return response.data;
}
