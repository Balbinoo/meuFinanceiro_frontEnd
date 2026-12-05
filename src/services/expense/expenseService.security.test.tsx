// @vitest-environment node

import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import dotenv from "dotenv";
dotenv.config({ path: ".env.test.local" });
import { api } from "../api";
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

let tokenUser1: string;
let tokenUser2: string;

beforeAll(async () => {
  const responseUser1 = await api.post("/api/token/", {
    username: process.env.TEST_USERNAME,
    password: process.env.TEST_PASSWORD,
  });

  tokenUser1 = responseUser1.data.access;

  const responseUser2 = await api.post("/api/token/", {
    username: process.env.TEST_USERNAME2,
    password: process.env.TEST_PASSWORD2,
  });

  tokenUser2 = responseUser2.data.access;
});

afterAll(() => {
  storage.clear();
  vi.unstubAllGlobals();
});

describe("Isolamento de dados - get_expected_month_expense", () => {
  it("deve retornar somente o get_expected_month_expense do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);
    const result = await get_expected_month_expense();

    expect(result).toEqual({ expected_month_expense: 3274.43 });
  });

  it("deve retornar somente o get_expected_month_expense do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);
    const result = await get_expected_month_expense();

    expect(result).toEqual({ expected_month_expense: 3289.97 });
  });

  it("não deve retornar o get_expected_month_expense do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_expected_month_expense();

    expect(result).not.toEqual({
      expected_month_expense: 3274.43,
    });
    expect(result).toEqual({ expected_month_expense: 3289.97 });
  });
});

describe("Isolamento de dados - get_expected_fixed_expense", () => {
  it("deve retornar somente o get_expected_fixed_expense do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);
    const result = await get_expected_fixed_expense();

    expect(result).toEqual({ expected_fixed_expense: 1812.82 });
  });

  it("deve retornar somente o get_expected_fixed_expense do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);
    const result = await get_expected_fixed_expense();

    expect(result).toEqual({ expected_fixed_expense: 1799.52 });
  });

  it("não deve retornar o get_expected_fixed_expense do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_expected_fixed_expense();

    expect(result).not.toEqual({
      expected_fixed_expense: 1812.82,
    });
    expect(result).toEqual({ expected_fixed_expense: 1799.52 });
  });
});

describe("Isolamento de dados - get_expected_variable_expense", () => {
  it("deve retornar somente o get_expected_variable_expense do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);
    const result = await get_expected_variable_expense();

    expect(result).toEqual({ expected_variable_expense: 1461.62 });
  });

  it("deve retornar somente o get_expected_variable_expense do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);
    const result = await get_expected_variable_expense();

    expect(result).toEqual({ expected_variable_expense: 1490.45 });
  });

  it("não deve retornar o get_expected_variable_expense do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_expected_variable_expense();

    expect(result).not.toEqual({
      expected_variable_expense: 1461.62,
    });
    expect(result).toEqual({ expected_variable_expense: 1490.45 });
  });
});

describe("Isolamento de dados - get_fixed_expenses", () => {
  it("deve retornar somente as despesas fixas do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_fixed_expenses();

    expect(result.fixed_expenses.length).toBeGreaterThan(0);

    result.fixed_expenses.forEach((expense) => {
      expect(expense.type).toBe("Fixed");
    });

    expect(result.fixed_expenses).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          account_name: "Banco do Brasil",
          amount: 1450,
          category: "Housing",
          date: "2026-05-05",
          name: "Aluguel mensal",
          store: "Imobiliária Central",
          type: "Fixed",
        }),
      ]),
    );
  });

  it("deve retornar somente as despesas fixas do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_fixed_expenses();

    expect(result.fixed_expenses.length).toBeGreaterThan(0);

    result.fixed_expenses.forEach((expense) => {
      expect(expense.type).toBe("Fixed");
    });

    expect(result.fixed_expenses).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          account_name: "Nubank",
          amount: 1450,
          category: "Housing",
          date: "2026-05-05",
          name: "Aluguel mensal",
          store: "Imobiliária Central",
          type: "Fixed",
        }),
      ]),
    );
  });

  it("não deve retornar despesas fixas do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_fixed_expenses();

    expect(result.fixed_expenses).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          store: "Aluguel",
          amount: 1500,
        }),
      ]),
    );
  });

  it("não deve retornar despesas fixas do usuário 2 quando autenticado como usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_fixed_expenses();

    expect(result.fixed_expenses).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          store: "Aluguel",
          amount: 1600,
        }),
      ]),
    );
  });

  it("deve filtrar as despesas fixas do usuário 1 pelo período informado", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_fixed_expenses("January 2026");

    result.fixed_expenses.forEach((expense) => {
      expect(expense.date).toMatch(/^2026-01/);
      expect(expense.type).toBe("Fixed");
    });
  });

  it("deve filtrar as despesas fixas do usuário 2 pelo período informado", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_fixed_expenses("January 2026");

    result.fixed_expenses.forEach((expense) => {
      expect(expense.date).toMatch(/^2026-01/);
      expect(expense.type).toBe("Fixed");
    });
  });

  it("não deve retornar despesas de outro usuário mesmo quando o período for informado", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_fixed_expenses("January 2026");

    expect(result.fixed_expenses).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          store: "Aluguel",
          amount: 1500,
        }),
      ]),
    );
  });
});

describe("Isolamento de dados - get_expenses_by_category", () => {
  it("deve retornar somente as despesas por categoria do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_expenses_by_category();

    expect(result).toHaveProperty("months");
    expect(result).toHaveProperty("expenses");

    expect(result.months).toHaveLength(5);

    // Exemplo: verificar uma despesa exclusiva do usuário 1.
    expect(result.expenses.Food["2026-12"]).toBe(595.7);
  });

  it("deve retornar somente as despesas por categoria do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_expenses_by_category();

    expect(result).toHaveProperty("months");
    expect(result).toHaveProperty("expenses");

    expect(result.months).toHaveLength(5);

    // Exemplo: verificar uma despesa exclusiva do usuário 2.
    expect(result.expenses.Food["2026-12"]).toBe(558);
  });

  it("não deve retornar os valores do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_expenses_by_category();

    expect(result.expenses.Food["2026-12"]).not.toBe(595.7);
    expect(result.expenses.Food["2026-12"]).toBe(558);
  });

  it("não deve retornar os valores do usuário 2 quando autenticado como usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_expenses_by_category();

    expect(result.expenses.Food["2026-12"]).not.toBe(558);
    expect(result.expenses.Food["2026-12"]).toBe(595.7);
  });

  it("deve retornar cinco meses para cada usuário", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const resultUser1 = await get_expenses_by_category();

    sessionStorage.setItem("access_token", tokenUser2);

    const resultUser2 = await get_expenses_by_category();

    expect(resultUser1.months).toHaveLength(5);
    expect(resultUser2.months).toHaveLength(5);
  });

  it("deve retornar os valores agrupados por categoria e mês", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_expenses_by_category();

    Object.values(result.expenses).forEach((category) => {
      expect(Object.keys(category)).toHaveLength(5);

      Object.values(category).forEach((amount) => {
        expect(amount).toBeTypeOf("number");
        expect(amount).toBeGreaterThanOrEqual(0);
      });
    });
  });
});

describe("Isolamento de dados - get_variable_expenses", () => {
  it("deve retornar somente as despesas variáveis do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_variable_expenses();

    expect(result).toHaveProperty("months");
    expect(result.months).toHaveLength(4);

    expect(result.months[3]).toEqual({
      month: "Dec",
      year: 2026,
      total: 1492.8,
    });
  });

  it("deve retornar somente as despesas variáveis do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_variable_expenses();

    expect(result).toHaveProperty("months");
    expect(result.months).toHaveLength(4);

    expect(result.months[3]).toEqual({
      month: "Dec",
      year: 2026,
      total: 1290.4,
    });
  });

  it("não deve retornar o total de despesas variáveis do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_variable_expenses();

    expect(result.months[3].total).not.toBe(1492.8);
    expect(result.months[3].total).toBe(1290.4);
  });

  it("não deve retornar o total de despesas variáveis do usuário 2 quando autenticado como usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_variable_expenses();

    expect(result.months[3].total).not.toBe(1290.4);
    expect(result.months[3].total).toBe(1492.8);
  });

  it("deve retornar os últimos quatro meses em ordem cronológica", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_variable_expenses();

    expect(result.months).toHaveLength(4);

    const monthNumbers = result.months.map((item) => {
      const date = new Date(`${item.month} 1, ${item.year}`);
      return item.year * 100 + date.getMonth() + 1;
    });

    expect(monthNumbers).toEqual([...monthNumbers].sort((a, b) => a - b));
  });

  it("deve retornar somente valores numéricos não negativos", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_variable_expenses();

    result.months.forEach((month) => {
      expect(month.total).toBeTypeOf("number");
      expect(month.total).toBeGreaterThanOrEqual(0);
    });
  });
});
