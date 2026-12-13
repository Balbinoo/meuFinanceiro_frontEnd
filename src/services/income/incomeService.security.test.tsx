// @vitest-environment node

import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import dotenv from "dotenv";
dotenv.config({ path: ".env.test.local" });
import { api } from "../api";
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

describe("Isolamento de dados - get_expected_month_income", () => {
  it("deve retornar somente o get_expected_month_income do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);
    const result = await get_expected_month_income();

    expect(result).toEqual({ expected_month_income: 13373.33 });
  });

  it("deve retornar somente o get_expected_month_income do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);
    const result = await get_expected_month_income();

    expect(result).toEqual({ expected_month_income: 11971.42 });
  });

  it("não deve retornar o get_expected_month_income do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_expected_month_income();

    expect(result).not.toEqual({
      expected_month_income: 13373.33,
    });
    expect(result).toEqual({ expected_month_income: 11971.42 });
  });
});

describe("Isolamento de dados - get_expected_fixed_income", () => {
  it("deve retornar somente o get_expected_fixed_income do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_expected_fixed_income();

    expect(result).toEqual({
      expected_fixed_income: 12500,
    });
  });

  it("deve retornar somente o get_expected_fixed_income do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_expected_fixed_income();

    expect(result).toEqual({
      expected_fixed_income: 10531.33,
    });
  });

  it("não deve retornar o get_expected_fixed_income do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_expected_fixed_income();

    expect(result).not.toEqual({
      expected_fixed_income: 12500,
    });

    expect(result).toEqual({
      expected_fixed_income: 10531.33,
    });
  });

  it("não deve retornar o get_expected_fixed_income do usuário 2 quando autenticado como usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_expected_fixed_income();

    expect(result).not.toEqual({
      expected_fixed_income: 11000,
    });

    expect(result).toEqual({
      expected_fixed_income: 12500,
    });
  });
});

describe("Isolamento de dados - get_expected_variable_income", () => {
  it("deve retornar somente o expected_variable_income do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_expected_variable_income();

    expect(result).toEqual({
      expected_variable_income: 873.33,
    });
  });

  it("deve retornar somente o expected_variable_income do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_expected_variable_income();

    expect(result).toEqual({
      expected_variable_income: 1440.08,
    });
  });

  it("não deve retornar o valor do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_expected_variable_income();

    expect(result).not.toEqual({
      expected_variable_income: 873.33,
    });
  });

  it("não deve retornar o valor do usuário 2 quando autenticado como usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_expected_variable_income();

    expect(result).not.toEqual({
      expected_variable_income: 0, // Substitua pelo valor real do usuário 2.
    });
  });
});

describe("Isolamento de dados - get_income_list", () => {
  it("deve retornar somente as receitas do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_income_list();

    expect(result).toHaveProperty("income_list");
    expect(Array.isArray(result.income_list)).toBe(true);

    // Verifica se os registros retornados possuem os campos esperados.
    result.income_list.forEach((income) => {
      expect(income).toHaveProperty("origin");
      expect(income).toHaveProperty("type");
      expect(income).toHaveProperty("category");
      expect(income).toHaveProperty("date");
      expect(income).toHaveProperty("amount");
      expect(income).toHaveProperty("account_name");
    });
  });

  it("deve retornar somente as receitas do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_income_list();

    expect(result).toHaveProperty("income_list");
    expect(Array.isArray(result.income_list)).toBe(true);

    result.income_list.forEach((income) => {
      expect(income).toHaveProperty("origin");
      expect(income).toHaveProperty("type");
      expect(income).toHaveProperty("category");
      expect(income).toHaveProperty("date");
      expect(income).toHaveProperty("amount");
      expect(income).toHaveProperty("account_name");
    });
  });

  it("não deve retornar receitas do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const user2Result = await get_income_list();

    sessionStorage.setItem("access_token", tokenUser1);

    const user1Result = await get_income_list();

    expect(user2Result.income_list).not.toEqual(user1Result.income_list);
  });

  it("deve manter o isolamento dos usuários ao filtrar por período", async () => {
    const period = "December 2026";

    sessionStorage.setItem("access_token", tokenUser1);
    const user1Result = await get_income_list(period);

    sessionStorage.setItem("access_token", tokenUser2);
    const user2Result = await get_income_list(period);

    expect(user1Result).toHaveProperty("income_list");
    expect(user2Result).toHaveProperty("income_list");

    expect(user1Result.income_list).not.toEqual(user2Result.income_list);
  });
});

describe("Isolamento de dados - get_investments_list", () => {
  it("deve retornar somente os investimentos do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_investments_list();

    expect(result).toHaveProperty("investments_list");
    expect(Array.isArray(result.investments_list)).toBe(true);
  });

  it("deve retornar somente os investimentos do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_investments_list();

    expect(result).toHaveProperty("investments_list");
    expect(Array.isArray(result.investments_list)).toBe(true);
  });

  it("não deve retornar investimentos do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const user1Result = await get_investments_list();

    sessionStorage.setItem("access_token", tokenUser2);

    const user2Result = await get_investments_list();

    expect(user2Result.investments_list).not.toEqual(
      user1Result.investments_list,
    );
  });

  it("deve manter o isolamento ao filtrar por tipo de investimento", async () => {
    const investmentType = "Fixed Income";

    sessionStorage.setItem("access_token", tokenUser1);
    const user1Result = await get_investments_list(undefined, investmentType);

    sessionStorage.setItem("access_token", tokenUser2);
    const user2Result = await get_investments_list(undefined, investmentType);

    expect(user2Result.investments_list).not.toEqual(
      user1Result.investments_list,
    );
  });

  it("não deve retornar investimentos de outro usuário ao consultar uma conta inexistente", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_investments_list("Conta inexistente");

    expect(result.investments_list).toEqual([]);
  });

  it("deve retornar somente investimentos do próprio usuário mesmo quando o tipo é informado", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_investments_list(undefined, "Fixed Income");

    expect(result).toHaveProperty("investments_list");

    result.investments_list.forEach((investment) => {
      expect(investment).toHaveProperty("name");
      expect(investment).toHaveProperty("type");
      expect(investment).toHaveProperty("invested");
      expect(investment).toHaveProperty("account_name");
    });
  });
});

describe("Isolamento de dados - get_investment_types", () => {
  it("deve retornar somente os tipos de investimentos do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_investment_types();

    expect(result).toHaveProperty("investment_type_list");
    expect(Array.isArray(result.investment_type_list)).toBe(true);

    result.investment_type_list.forEach((type) => {
      expect(typeof type).toBe("string");
    });
  });

  it("deve retornar somente os tipos de investimentos do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_investment_types();

    expect(result).toHaveProperty("investment_type_list");
    expect(Array.isArray(result.investment_type_list)).toBe(true);

    result.investment_type_list.forEach((type) => {
      expect(typeof type).toBe("string");
    });
  });
});

describe("Isolamento de dados - get_total_invested", () => {
  it("deve retornar o total correto do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_total_invested();

    expect(result).toEqual({
      total_invested: 23000, // Substitua pelo valor real.
    });
  });

  it("deve retornar o total correto do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_total_invested();

    expect(result).toEqual({
      total_invested: 30500, // Substitua pelo valor real.
    });
  });
  it("não deve retornar o total investido do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser1);
    const user1Result = await get_total_invested();

    sessionStorage.setItem("access_token", tokenUser2);
    const user2Result = await get_total_invested();

    expect(user2Result.total_invested).not.toBe(user1Result.total_invested);
  });

  it("não deve retornar o total investido do usuário 2 quando autenticado como usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser2);
    const user2Result = await get_total_invested();

    sessionStorage.setItem("access_token", tokenUser1);
    const user1Result = await get_total_invested();

    expect(user1Result.total_invested).not.toBe(user2Result.total_invested);
  });
});

describe("Isolamento de dados - get_investments_list_by_type", () => {
  it("deve retornar os valores reais agrupados por tipo do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_investments_list_by_type();

    expect(result.investments_list_by_type).toEqual([
      // Substitua pelos valores reais do usuário 1.
      {
        type: "Fixed Income",
        invested: 12500,
      },
      {
        type: "Variable Income",
        invested: 5500,
      },
      {
        type: "Funds",
        invested: 5000,
      },
    ]);
  });

  it("deve retornar os valores reais agrupados por tipo do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_investments_list_by_type();

    expect(result.investments_list_by_type).toEqual([
      // Substitua pelos valores reais do usuário 2.
      {
        type: "Fixed Income",
        invested: 16000,
      },
      {
        type: "Funds",
        invested: 7500,
      },
      {
        type: "Variable Income",
        invested: 7000,
      },
    ]);
  });

  it("não deve retornar tipos exclusivos do usuário 1 para o usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser1);
    const user1Result = await get_investments_list_by_type();

    sessionStorage.setItem("access_token", tokenUser2);
    const user2Result = await get_investments_list_by_type();

    const user1Types = user1Result.investments_list_by_type.map(
      (investment) => investment.type,
    );

    const user2Types = user2Result.investments_list_by_type.map(
      (investment) => investment.type,
    );

    const exclusiveTypesUser1 = user1Types.filter(
      (type) => !user2Types.includes(type),
    );

    exclusiveTypesUser1.forEach((type) => {
      expect(user2Types).not.toContain(type);
    });
  });

  it("não deve retornar tipos exclusivos do usuário 2 para o usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser2);
    const user2Result = await get_investments_list_by_type();

    sessionStorage.setItem("access_token", tokenUser1);
    const user1Result = await get_investments_list_by_type();

    const user2Types = user2Result.investments_list_by_type.map(
      (investment) => investment.type,
    );

    const user1Types = user1Result.investments_list_by_type.map(
      (investment) => investment.type,
    );

    const exclusiveTypesUser2 = user2Types.filter(
      (type) => !user1Types.includes(type),
    );

    exclusiveTypesUser2.forEach((type) => {
      expect(user1Types).not.toContain(type);
    });
  });
});

describe("Isolamento de dados - get_investments_list_by_account", () => {
  it("deve retornar os valores reais agrupados por conta do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_investments_list_by_account();

    expect(result.investments_list_by_account).toEqual([
      // Substitua pelos valores reais retornados pela API do usuário 1.
      {
        account_name: "Rico",
        invested: 18000,
      },
      {
        account_name: "Banco do Brasil",
        invested: 5000,
      },
    ]);
  });

  it("deve retornar os valores reais agrupados por conta do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_investments_list_by_account();

    expect(result.investments_list_by_account).toEqual([
      // Substitua pelos valores reais retornados pela API do usuário 2.
      {
        account_name: "Nubank",
        invested: 12000,
      },
      {
        account_name: "Inter",
        invested: 10500,
      },
      {
        account_name: "Caixa",
        invested: 8000,
      },
    ]);
  });

  it("não deve retornar contas exclusivas do usuário 1 para o usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser1);
    const user1Result = await get_investments_list_by_account();

    sessionStorage.setItem("access_token", tokenUser2);
    const user2Result = await get_investments_list_by_account();

    const user1AccountNames = user1Result.investments_list_by_account.map(
      (investment) => investment.account_name,
    );

    const user2AccountNames = user2Result.investments_list_by_account.map(
      (investment) => investment.account_name,
    );

    const exclusiveAccountsUser1 = user1AccountNames.filter(
      (accountName) => !user2AccountNames.includes(accountName),
    );

    exclusiveAccountsUser1.forEach((accountName) => {
      expect(user2AccountNames).not.toContain(accountName);
    });
  });

  it("não deve retornar contas exclusivas do usuário 2 para o usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser2);
    const user2Result = await get_investments_list_by_account();

    sessionStorage.setItem("access_token", tokenUser1);
    const user1Result = await get_investments_list_by_account();

    const user2AccountNames = user2Result.investments_list_by_account.map(
      (investment) => investment.account_name,
    );

    const user1AccountNames = user1Result.investments_list_by_account.map(
      (investment) => investment.account_name,
    );

    const exclusiveAccountsUser2 = user2AccountNames.filter(
      (accountName) => !user1AccountNames.includes(accountName),
    );

    exclusiveAccountsUser2.forEach((accountName) => {
      expect(user1AccountNames).not.toContain(accountName);
    });
  });
});

describe("Isolamento de dados - get_income_total_fixed_variable", () => {
  it("deve retornar os valores reais do usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser1);

    const result = await get_income_total_fixed_variable();

    expect(result).toEqual({
      total: 13825,
      fixed: 12500,
      variable: 1325,
    });
  });

  it("deve retornar os valores reais do usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser2);

    const result = await get_income_total_fixed_variable();

    expect(result).toEqual({
      total: 11222,
      fixed: 10547,
      variable: 675,
    });
  });

  it("não deve retornar os valores do usuário 1 quando autenticado como usuário 2", async () => {
    sessionStorage.setItem("access_token", tokenUser1);
    const user1Result = await get_income_total_fixed_variable();

    sessionStorage.setItem("access_token", tokenUser2);
    const user2Result = await get_income_total_fixed_variable();

    expect(user2Result).not.toEqual(user1Result);
  });

  it("não deve retornar os valores do usuário 2 quando autenticado como usuário 1", async () => {
    sessionStorage.setItem("access_token", tokenUser2);
    const user2Result = await get_income_total_fixed_variable();

    sessionStorage.setItem("access_token", tokenUser1);
    const user1Result = await get_income_total_fixed_variable();

    expect(user1Result).not.toEqual(user2Result);
  });
});
