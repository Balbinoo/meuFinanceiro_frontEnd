import type {
  expenseCategoriesResponse,
  ExpenseCategory,
} from "../types/economy/economyType";
import type { VariableExpensesChartResponse } from "../types/expense/expenseType";

export function calculateBiggestExpense(
  expenseCategoriesData: expenseCategoriesResponse,
): ExpenseCategory | null {
  return expenseCategoriesData.categories.length
    ? expenseCategoriesData.categories.reduce((biggest, current) =>
        current.total_amount > biggest.total_amount ? current : biggest,
      )
    : null;
}

export const calculateAverageExpense = (
  barExpensesData?: VariableExpensesChartResponse,
) => {
  if (!barExpensesData?.months.length) return 0;
  const total = barExpensesData.months.reduce(
    (sum, month) => sum + month.total,
    0,
  );
  return total / barExpensesData.months.length;
};

export const getExpenseMonths = (
  barExpensesData?: VariableExpensesChartResponse,
) => barExpensesData?.months.map(({ month }) => month) ?? [];
