// @vitest-environment node

import { describe, it, expect, beforeEach, vi } from "vitest";
import dotenv from "dotenv";
dotenv.config({ path: ".env.test.local" });
import { api } from "../api";
import { afterEach } from "node:test";
import {
  get_expected_fixed_income,
  get_expected_month_income,
  get_expected_variable_income,
  get_income_list,
  get_income_total_fixed_variable,
  get_investment_types,
  get_investments_list,
  get_investments_list_by_account,
  get_investments_list_by_type,
  get_total_invested,
} from "./incomeService";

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

describe("Integração - getExpectedMonthIncome", () => {
  it("deve consultar o backend e retornar expectedMonthIncome", async () => {
    const result = await get_expected_month_income();

    expect(result).toEqual({
      expected_month_income: 13373.33,
    });
  });

  it("deve retornar um objeto contendo a propriedade expected_month_income", async () => {
    const result = await get_expected_month_income();

    expect(result).toHaveProperty("expected_month_income");
    expect(result.expected_month_income).toBeTypeOf("number");
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_expected_month_income()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getExpectedFixedIncome", () => {
  it("deve consultar o backend e retornar getExpectedFixedIncome", async () => {
    const result = await get_expected_fixed_income();

    expect(result).toEqual({
      expected_fixed_income: 12500,
    });
  });

  it("deve retornar um objeto contendo a propriedade expected_fixed_income", async () => {
    const result = await get_expected_fixed_income();

    expect(result).toHaveProperty("expected_fixed_income");
    expect(result.expected_fixed_income).toBeTypeOf("number");
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_expected_fixed_income()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getExpectedVariableIncome", () => {
  it("deve consultar o backend e retornar getExpectedVariableIncome", async () => {
    const result = await get_expected_variable_income();

    expect(result).toEqual({
      expected_variable_income: 873.33,
    });
  });

  it("deve retornar um objeto contendo a propriedade expected_variable_income", async () => {
    const result = await get_expected_variable_income();

    expect(result).toHaveProperty("expected_variable_income");
    expect(result.expected_variable_income).toBeTypeOf("number");
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_expected_variable_income()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getIncomeList", () => {
  it("deve consultar o backend e retornar a lista de receitas", async () => {
    const result = await get_income_list();

    expect(result.income_list).toContainEqual({
      account_name: "Banco do Brasil",
      amount: 1325,
      category: "Gift",
      date: "2026-12-18",
      origin: "Bar do Gil",
      type: "Variable",
    });
  });

  it("deve retornar um objeto contendo a propriedade income_list", async () => {
    const result = await get_income_list();

    expect(result).toHaveProperty("income_list");
    expect(result.income_list).toBeInstanceOf(Array);
  });

  it("deve retornar receitas com todas as propriedades esperadas", async () => {
    const result = await get_income_list();

    result.income_list.forEach((income) => {
      expect(income).toHaveProperty("origin");
      expect(income).toHaveProperty("type");
      expect(income).toHaveProperty("category");
      expect(income).toHaveProperty("date");
      expect(income).toHaveProperty("amount");
      expect(income).toHaveProperty("account_name");

      expect(income.origin).toBeTypeOf("string");
      expect(income.type).toBeTypeOf("string");
      expect(income.category).toBeTypeOf("string");
      expect(income.date).toBeTypeOf("string");
      expect(income.amount).toBeTypeOf("number");
      expect(income.account_name).toBeTypeOf("string");
    });
  });

  it("deve retornar as receitas de um período específico", async () => {
    const result = await get_income_list("December 2026");

    expect(result.income_list.length).toBeGreaterThan(0);

    result.income_list.forEach((income) => {
      expect(income.date).toMatch(/^2026-12-/);
    });
  });

  it("deve retornar uma lista vazia quando não houver receitas no período", async () => {
    const result = await get_income_list("January 2020");

    expect(result).toEqual({
      income_list: [],
    });
  });

  it("deve rejeitar a requisição quando o período for inválido", async () => {
    await expect(get_income_list("Invalid Period")).rejects.toMatchObject({
      response: {
        status: 400,
      },
    });
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_income_list()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getInvestmentsList", () => {
  it("deve consultar o backend e retornar a lista de investimentos", async () => {
    const result = await get_investments_list();

    expect(result.investments_list).toContainEqual({
      name: "CDB Banco do Brasil",
      type: "Fixed Income",
      invested: 2000,
      account_name: "Banco do Brasil",
    });
  });

  it("deve retornar um objeto contendo a propriedade investments_list", async () => {
    const result = await get_investments_list();

    expect(result).toHaveProperty("investments_list");
    expect(result.investments_list).toBeInstanceOf(Array);
  });

  it("deve retornar investimentos com todas as propriedades esperadas", async () => {
    const result = await get_investments_list();

    result.investments_list.forEach((investment) => {
      expect(investment).toHaveProperty("name");
      expect(investment).toHaveProperty("type");
      expect(investment).toHaveProperty("invested");
      expect(investment).toHaveProperty("account_name");

      expect(investment.name).toBeTypeOf("string");
      expect(investment.type).toBeTypeOf("string");
      expect(investment.invested).toBeTypeOf("number");
      expect(investment.account_name).toBeTypeOf("string");
    });
  });

  it("deve retornar investimentos de uma conta específica", async () => {
    const result = await get_investments_list("Banco do Brasil");

    expect(result.investments_list.length).toBeGreaterThan(0);

    result.investments_list.forEach((investment) => {
      expect(investment.account_name).toBe("Banco do Brasil");
    });
  });

  it("deve retornar investimentos de um tipo específico", async () => {
    const result = await get_investments_list(undefined, "Fixed Income");

    expect(result.investments_list.length).toBeGreaterThan(0);

    result.investments_list.forEach((investment) => {
      expect(investment.type).toBe("Fixed Income");
    });
  });

  it("deve retornar investimentos filtrados por conta e tipo simultaneamente", async () => {
    const result = await get_investments_list(
      "Banco do Brasil",
      "Fixed Income",
    );

    expect(result.investments_list.length).toBeGreaterThan(0);

    result.investments_list.forEach((investment) => {
      expect(investment.account_name).toBe("Banco do Brasil");
      expect(investment.type).toBe("Fixed Income");
    });
  });

  it("deve retornar uma lista vazia quando a conta não existir", async () => {
    const result = await get_investments_list("Conta inexistente");

    expect(result).toEqual({
      investments_list: [],
    });
  });

  it("deve retornar uma lista vazia quando o tipo não existir", async () => {
    const result = await get_investments_list(undefined, "Tipo inexistente");

    expect(result).toEqual({
      investments_list: [],
    });
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_investments_list()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getInvestmentTypes", () => {
  it("deve consultar o backend e retornar a lista de tipos de investimento", async () => {
    const result = await get_investment_types();

    expect(result).toEqual({
      investment_type_list: ["Fixed Income", "Funds", "Variable Income"],
    });
  });

  it("deve retornar um objeto contendo a propriedade investment_type_list", async () => {
    const result = await get_investment_types();

    expect(result).toHaveProperty("investment_type_list");
    expect(result.investment_type_list).toBeInstanceOf(Array);
  });

  it("deve retornar os tipos de investimento esperados", async () => {
    const result = await get_investment_types();

    expect(result.investment_type_list).toContain("Fixed Income");
    expect(result.investment_type_list).toContain("Variable Income");
    expect(result.investment_type_list).toContain("Funds");
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_investment_types()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getTotalInvested", () => {
  it("deve consultar o backend e retornar o total investido", async () => {
    const result = await get_total_invested();

    expect(result).toEqual({
      total_invested: 23000,
    });
  });

  it("deve retornar o valor total investido como um número positivo", async () => {
    const result = await get_total_invested();

    expect(result.total_invested).toBeGreaterThan(0);
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_total_invested()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getInvestmentsListByType", () => {
  it("deve consultar o backend e retornar os investimentos agrupados por tipo", async () => {
    const result = await get_investments_list_by_type();

    expect(result.investments_list_by_type).toContainEqual({
      type: "Fixed Income",
      invested: 12500,
    });
  });

  it("deve retornar um objeto contendo a propriedade investments_list_by_type", async () => {
    const result = await get_investments_list_by_type();

    expect(result).toHaveProperty("investments_list_by_type");
    expect(result.investments_list_by_type).toBeInstanceOf(Array);
  });

  it("deve retornar investimentos com todas as propriedades esperadas", async () => {
    const result = await get_investments_list_by_type();

    result.investments_list_by_type.forEach((investment) => {
      expect(investment).toHaveProperty("type");
      expect(investment).toHaveProperty("invested");

      expect(investment.type).toBeTypeOf("string");
      expect(investment.invested).toBeTypeOf("number");
    });
  });

  it("deve retornar os investimentos ordenados pelo valor investido em ordem decrescente", async () => {
    const result = await get_investments_list_by_type();

    const investedValues = result.investments_list_by_type.map(
      (investment) => investment.invested,
    );

    const sortedValues = [...investedValues].sort((a, b) => b - a);

    expect(investedValues).toEqual(sortedValues);
  });

  it("deve retornar valores investidos positivos ou iguais a zero", async () => {
    const result = await get_investments_list_by_type();

    result.investments_list_by_type.forEach((investment) => {
      expect(investment.invested).toBeGreaterThanOrEqual(0);
    });
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_investments_list_by_type()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getInvestmentsListByAccount", () => {
  it("deve consultar o backend e retornar os investimentos agrupados por conta", async () => {
    const result = await get_investments_list_by_account();

    expect(result.investments_list_by_account).toContainEqual({
      account_name: "Banco do Brasil",
      invested: 5000,
    });
  });

  it("deve retornar um objeto contendo a propriedade investments_list_by_account", async () => {
    const result = await get_investments_list_by_account();

    expect(result).toHaveProperty("investments_list_by_account");
    expect(result.investments_list_by_account).toBeInstanceOf(Array);
  });

  it("deve retornar investimentos com todas as propriedades esperadas", async () => {
    const result = await get_investments_list_by_account();

    result.investments_list_by_account.forEach((investment) => {
      expect(investment).toHaveProperty("account_name");
      expect(investment).toHaveProperty("invested");

      expect(investment.account_name).toBeTypeOf("string");
      expect(investment.invested).toBeTypeOf("number");
    });
  });

  it("deve retornar os investimentos ordenados pelo valor investido em ordem decrescente", async () => {
    const result = await get_investments_list_by_account();

    const investedValues = result.investments_list_by_account.map(
      (investment) => investment.invested,
    );

    const sortedValues = [...investedValues].sort((a, b) => b - a);

    expect(investedValues).toEqual(sortedValues);
  });

  it("deve retornar valores investidos positivos ou iguais a zero", async () => {
    const result = await get_investments_list_by_account();

    result.investments_list_by_account.forEach((investment) => {
      expect(investment.invested).toBeGreaterThanOrEqual(0);
    });
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_investments_list_by_account()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});

describe("Integração - getIncomeTotalFixedVariable", () => {
  it("deve consultar o backend e retornar o total de receitas fixas e variáveis", async () => {
    const result = await get_income_total_fixed_variable();

    expect(result).toEqual({
      total: 13825,
      fixed: 12500,
      variable: 1325,
    });
  });

  it("deve retornar um objeto contendo as propriedades total, fixed e variable", async () => {
    const result = await get_income_total_fixed_variable();

    expect(result).toHaveProperty("total");
    expect(result).toHaveProperty("fixed");
    expect(result).toHaveProperty("variable");

    expect(result.total).toBeTypeOf("number");
    expect(result.fixed).toBeTypeOf("number");
    expect(result.variable).toBeTypeOf("number");
  });

  it("deve retornar o total correspondente à soma das receitas fixas e variáveis", async () => {
    const result = await get_income_total_fixed_variable();

    expect(result.total).toBeCloseTo(result.fixed + result.variable, 2);
  });

  it("deve retornar valores não negativos para os totais", async () => {
    const result = await get_income_total_fixed_variable();

    expect(result.total).toBeGreaterThanOrEqual(0);
    expect(result.fixed).toBeGreaterThanOrEqual(0);
    expect(result.variable).toBeGreaterThanOrEqual(0);
  });

  it("deve rejeitar a requisição quando não houver token", async () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    await expect(get_income_total_fixed_variable()).rejects.toMatchObject({
      response: {
        status: 401,
      },
    });
  });
});
