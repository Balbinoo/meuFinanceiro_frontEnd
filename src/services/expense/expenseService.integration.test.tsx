// @vitest-environment node

import { describe, it, expect, beforeEach, vi } from "vitest";
import dotenv from "dotenv";
dotenv.config({ path: ".env.test.local" });
import { api } from "../api";
import { afterEach } from "node:test";
import {
  get_expected_fixed_expense,
  get_expected_month_expense,
  get_expected_variable_expense,
  get_expenses_by_category,
  get_fixed_expenses,
  get_variable_expenses,
} from "./expenseService";

const storage = new Map<string, string>();

vi.stubGlobal("sessionStorage", {
  getItem: (key: string) => storage.get(key) ?? null,
  setItem: (key: string, value: string) => storage.set(key, String(value)),
  removeItem: (key: string) => storage.delete(key),
});

beforeEach(async () => {
  const response = await api.post("/api/token/", {
    username: process.env.TEST_USERNAME,
    password: process.env.TEST_PASSWORD,
  });

  sessionStorage.setItem("access_token", response.data.access);
});

afterEach(() => {
  sessionStorage.removeItem("access_token");
  sessionStorage.removeItem("refresh_token");
  vi.unstubAllGlobals();
});

describe("Integração - getExpectedMonthExpense", () => {
  it("deve consultar o backend e retornar expectedMonthExpense", async () => {
    const result = await get_expected_month_expense();

    expect(result).toEqual({
      expected_month_expense: 3274.43,
    });
  });

  it("deve retornar um objeto contendo a propriedade expected_month_expense", async () => {
    const result = await get_expected_month_expense();

    expect(result).toHaveProperty("expected_month_expense");
    expect(result.expected_month_expense).toBeTypeOf("number");
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_expected_month_expense()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getExpectedFixedExpense", () => {
  it("deve consultar o backend e retornar getExpectedFixedExpense", async () => {
    const result = await get_expected_fixed_expense();

    expect(result).toEqual({
      expected_fixed_expense: 1812.82,
    });
  });

  it("deve retornar um objeto contendo a propriedade expected_fixed_expense", async () => {
    const result = await get_expected_fixed_expense();

    expect(result).toHaveProperty("expected_fixed_expense");
    expect(result.expected_fixed_expense).toBeTypeOf("number");
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_expected_fixed_expense()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getExpectedVariableExpense", () => {
  it("deve consultar o backend e retornar getExpectedVariableExpense", async () => {
    const result = await get_expected_variable_expense();

    expect(result).toEqual({
      expected_variable_expense: 1461.62,
    });
  });

  it("deve retornar um objeto contendo a propriedade expected_variable_expense", async () => {
    const result = await get_expected_variable_expense();

    expect(result).toHaveProperty("expected_variable_expense");
    expect(result.expected_variable_expense).toBeTypeOf("number");
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_expected_variable_expense()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getFixedExpenses", () => {
  it("deve consultar o backend e retornar as despesas fixas", async () => {
    const result = await get_fixed_expenses();

    expect(result).toHaveProperty("fixed_expenses");
    expect(result.fixed_expenses).toBeInstanceOf(Array);
  });

  it("deve retornar despesas contendo as propriedades esperadas", async () => {
    const result = await get_fixed_expenses();

    if (result.fixed_expenses.length > 0) {
      const expense = result.fixed_expenses[0];

      expect(expense).toHaveProperty("store");
      expect(expense).toHaveProperty("name");
      expect(expense).toHaveProperty("category");
      expect(expense).toHaveProperty("type");
      expect(expense).toHaveProperty("date");
      expect(expense).toHaveProperty("amount");
      expect(expense).toHaveProperty("account_name");

      expect(expense.type).toBe("Fixed");
      expect(expense.amount).toBeTypeOf("number");
    }
  });

  it("deve filtrar as despesas fixas pelo período informado", async () => {
    const result = await get_fixed_expenses("January 2026");

    expect(result).toHaveProperty("fixed_expenses");
    expect(result.fixed_expenses).toBeInstanceOf(Array);

    result.fixed_expenses.forEach((expense) => {
      expect(expense.date).toMatch(/^2026-01/);
      expect(expense.type).toBe("Fixed");
    });
  });

  it("deve retornar uma lista vazia quando não houver despesas no período", async () => {
    const result = await get_fixed_expenses("January 1990");

    expect(result).toEqual({
      fixed_expenses: [],
    });
  });

  it("deve retornar uma lista vazia quando não houver despesas fixas", async () => {
    const result = await get_fixed_expenses("January 1990");

    expect(result.fixed_expenses).toHaveLength(0);
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_fixed_expenses()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getExpensesByCategory", () => {
  it("deve consultar o backend e retornar as despesas por categoria", async () => {
    const result = await get_expenses_by_category();

    expect(result).toHaveProperty("months");
    expect(result).toHaveProperty("expenses");

    expect(result.months).toBeInstanceOf(Array);
    expect(result.expenses).toBeTypeOf("object");
  });

  it("deve retornar os últimos cinco meses", async () => {
    const result = await get_expenses_by_category();

    expect(result.months).toHaveLength(5);

    result.months.forEach((month) => {
      expect(month).toHaveProperty("key");
      expect(month).toHaveProperty("label");

      expect(month.key).toMatch(/^\d{4}-\d{2}$/);
      expect(month.label).toBeTypeOf("string");
    });
  });

  it("deve retornar os valores das despesas agrupados por categoria e mês", async () => {
    const result = await get_expenses_by_category();

    Object.values(result.expenses).forEach((category) => {
      Object.values(category).forEach((amount) => {
        expect(amount).toBeTypeOf("number");
        expect(amount).toBeGreaterThanOrEqual(0);
      });
    });
  });

  it("deve retornar os valores de todos os meses para cada categoria", async () => {
    const result = await get_expenses_by_category();

    Object.values(result.expenses).forEach((category) => {
      expect(Object.keys(category)).toHaveLength(5);

      result.months.forEach((month) => {
        expect(category).toHaveProperty(month.key);
      });
    });
  });

  it("deve retornar zero para categorias sem despesas", async () => {
    const result = await get_expenses_by_category();

    Object.values(result.expenses).forEach((category) => {
      Object.values(category).forEach((amount) => {
        expect(amount).not.toBeNaN();
      });
    });
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_expenses_by_category()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getVariableExpenses", () => {
  it("deve consultar o backend e retornar as despesas variáveis", async () => {
    const result = await get_variable_expenses();

    expect(result).toHaveProperty("months");
    expect(result.months).toBeInstanceOf(Array);
  });

  it("deve retornar os últimos quatro meses", async () => {
    const result = await get_variable_expenses();

    expect(result.months).toHaveLength(4);

    result.months.forEach((month) => {
      expect(month).toHaveProperty("month");
      expect(month).toHaveProperty("year");
      expect(month).toHaveProperty("total");

      expect(month.month).toBeTypeOf("string");
      expect(month.year).toBeTypeOf("number");
      expect(month.total).toBeTypeOf("number");
    });
  });

  it("deve retornar os meses em ordem cronológica", async () => {
    const result = await get_variable_expenses();

    const months = result.months.map(
      (item) =>
        item.year * 100 +
        new Date(`${item.month} 1, ${item.year}`).getMonth() +
        1,
    );

    expect(months).toEqual([...months].sort((a, b) => a - b));
  });

  it("deve retornar valores totais maiores ou iguais a zero", async () => {
    const result = await get_variable_expenses();

    result.months.forEach((month) => {
      expect(month.total).toBeGreaterThanOrEqual(0);
    });
  });

  it("deve retornar zero nos meses sem despesas variáveis", async () => {
    const result = await get_variable_expenses();

    result.months.forEach((month) => {
      expect(month.total).not.toBeNaN();
    });
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_variable_expenses()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});
