import { describe, it, expect, vi, beforeEach } from "vitest";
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

vi.mock("../api", () => {
  const mockedApi = {
    get: vi.fn(),
  };

  return {
    api: mockedApi,
    default: mockedApi,
  };
});

beforeEach(() => {
  vi.clearAllMocks();
});

describe("get_expected_month_income", () => {
  it("deve chamar o endpoint get_expected_month_income correto", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { expected_month_income: 100 },
    });

    await get_expected_month_income();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith("/api/income_page/expected_incomes/");
  });

  it("deve retornar os dados da resposta da API get_expected_month_income", async () => {
    const responseData = {
      expected_month_income: 200,
    };

    vi.mocked(api.get).mockResolvedValue({
      data: responseData,
    });

    const result = await get_expected_month_income();

    expect(result).toEqual(responseData);
  });

  it("get_expected_month_income deve retornar zero quando não houver despesas", async () => {
    const responseData = {
      expected_month_income: 0,
    };

    vi.mocked(api.get).mockResolvedValue({
      data: responseData,
    });

    const result = await get_expected_month_income();

    expect(result.expected_month_income).toBe(0);
  });

  it("get_expected_month_income deve retornar valores decimais corretamente", async () => {
    const responseData = {
      expected_month_income: 123.45,
    };

    vi.mocked(api.get).mockResolvedValue({
      data: responseData,
    });

    const result = await get_expected_month_income();

    expect(result.expected_month_income).toBe(123.45);
  });

  it("deve propagar erros retornados pela API get_expected_month_income", async () => {
    const error = new Error("Falha ao buscar receitas previstas");

    vi.mocked(api.get).mockRejectedValueOnce(error);

    await expect(get_expected_month_income()).rejects.toBe(error);
  });
});

describe("get_expected_fixed_income", () => {
  it("deve chamar o endpoint get_expected_fixed_income correto", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { expected_fixed_income: 100 },
    });

    await get_expected_fixed_income();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith("/api/income_page/expected_fixed/");
  });

  it("deve retornar os dados da resposta da API get_expected_fixed_income", async () => {
    const responseData = {
      expected_fixed_income: 200,
    };

    vi.mocked(api.get).mockResolvedValue({
      data: responseData,
    });

    const result = await get_expected_fixed_income();

    expect(result).toEqual(responseData);
  });

  it("get_expected_fixed_income deve retornar zero quando não houver receitas fixas", async () => {
    const responseData = {
      expected_fixed_income: 0,
    };

    vi.mocked(api.get).mockResolvedValue({
      data: responseData,
    });

    const result = await get_expected_fixed_income();

    expect(result.expected_fixed_income).toBe(0);
  });

  it("get_expected_fixed_income deve retornar valores decimais corretamente", async () => {
    const responseData = {
      expected_fixed_income: 123.45,
    };

    vi.mocked(api.get).mockResolvedValue({
      data: responseData,
    });

    const result = await get_expected_fixed_income();

    expect(result.expected_fixed_income).toBe(123.45);
  });

  it("deve propagar erros retornados pela API get_expected_fixed_income", async () => {
    const error = new Error("Falha ao buscar receitas fixas previstas");

    vi.mocked(api.get).mockRejectedValueOnce(error);

    await expect(get_expected_fixed_income()).rejects.toBe(error);
  });
});

describe("get_expected_variable_income", () => {
  it("deve chamar o endpoint get_expected_variable_income correto", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { expected_variable_income: 100 },
    });

    await get_expected_variable_income();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith("/api/income_page/expected_variable/");
  });

  it("deve retornar os dados da resposta da API get_expected_variable_income", async () => {
    const responseData = { expected_variable_income: 200 };

    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_expected_variable_income();

    expect(result).toEqual(responseData);
  });

  it("get_expected_variable_income deve retornar zero quando não houver receitas variáveis", async () => {
    const responseData = { expected_variable_income: 0 };

    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_expected_variable_income();

    expect(result.expected_variable_income).toBe(0);
  });

  it("get_expected_variable_income deve retornar valores decimais corretamente", async () => {
    const responseData = { expected_variable_income: 123.45 };

    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_expected_variable_income();

    expect(result.expected_variable_income).toBe(123.45);
  });

  it("deve propagar erros retornados pela API get_expected_variable_income", async () => {
    const error = new Error("Falha ao buscar receitas variáveis previstas");

    vi.mocked(api.get).mockRejectedValueOnce(error);

    await expect(get_expected_variable_income()).rejects.toBe(error);
  });
});

describe("get_income_list", () => {
  const responseData = {
    income_list: [
      {
        origin: "Salário",
        type: "Fixed",
        category: "Salary",
        date: "2026-12-01",
        amount: 3500.5,
        account_name: "Conta corrente",
      },
      {
        origin: "Freelance",
        type: "Variable",
        category: "Freelance",
        date: "2026-12-05",
        amount: 800.75,
        account_name: "Conta poupança",
      },
    ],
  };

  it("deve chamar o endpoint get_income_list corretamente", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    await get_income_list();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith("/api/income_page/income_list/", {
      params: {
        period: undefined,
      },
    });
  });

  it("deve enviar o período como parâmetro da requisição", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    await get_income_list("December 2026");

    expect(api.get).toHaveBeenCalledWith("/api/income_page/income_list/", {
      params: {
        period: "December 2026",
      },
    });
  });

  it("deve enviar undefined quando o período for null", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    await get_income_list(null);

    expect(api.get).toHaveBeenCalledWith("/api/income_page/income_list/", {
      params: {
        period: undefined,
      },
    });
  });

  it("deve retornar os dados da resposta da API", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_income_list();

    expect(result).toEqual(responseData);
  });

  it("deve retornar uma lista vazia quando não houver receitas", async () => {
    const emptyResponse = { income_list: [] };

    vi.mocked(api.get).mockResolvedValue({ data: emptyResponse });

    const result = await get_income_list();

    expect(result.income_list).toEqual([]);
    expect(result.income_list).toHaveLength(0);
  });

  it("deve retornar corretamente os dados de cada receita", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_income_list();

    expect(result.income_list[0]).toEqual({
      origin: "Salário",
      type: "Fixed",
      category: "Salary",
      date: "2026-12-01",
      amount: 3500.5,
      account_name: "Conta corrente",
    });
  });

  it("deve propagar erros retornados pela API", async () => {
    const error = new Error("Falha ao buscar lista de receitas");

    vi.mocked(api.get).mockRejectedValueOnce(error);

    await expect(get_income_list()).rejects.toBe(error);
  });
});

describe("get_investments_list", () => {
  const responseData = {
    investments_list: [
      {
        name: "CDB Banco X",
        type: "Fixed Income",
        invested: 1500.5,
        account_name: "Conta corrente",
      },
      {
        name: "Ações Empresa Y",
        type: "Variable Income",
        invested: 2500.75,
        account_name: "Conta investimentos",
      },
    ],
  };

  it("deve chamar o endpoint get_investments_list corretamente", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    await get_investments_list();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith("/api/income_page/investments_list/", {
      params: {
        account: undefined,
        type: undefined,
      },
    });
  });

  it("deve enviar o parâmetro account corretamente", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    await get_investments_list("Conta corrente");

    expect(api.get).toHaveBeenCalledWith("/api/income_page/investments_list/", {
      params: {
        account: "Conta corrente",
        type: undefined,
      },
    });
  });

  it("deve enviar o parâmetro type corretamente", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    await get_investments_list(undefined, "Fixed Income");

    expect(api.get).toHaveBeenCalledWith("/api/income_page/investments_list/", {
      params: {
        account: undefined,
        type: "Fixed Income",
      },
    });
  });

  it("deve enviar account e type quando ambos forem informados", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    await get_investments_list("Conta corrente", "Fixed Income");

    expect(api.get).toHaveBeenCalledWith("/api/income_page/investments_list/", {
      params: {
        account: "Conta corrente",
        type: "Fixed Income",
      },
    });
  });

  it("deve enviar undefined quando os parâmetros forem null", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    await get_investments_list(null, null);

    expect(api.get).toHaveBeenCalledWith("/api/income_page/investments_list/", {
      params: {
        account: undefined,
        type: undefined,
      },
    });
  });

  it("deve retornar os dados da resposta da API", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_investments_list();

    expect(result).toEqual(responseData);
  });

  it("deve retornar uma lista vazia quando não houver investimentos", async () => {
    const emptyResponse = { investments_list: [] };

    vi.mocked(api.get).mockResolvedValue({ data: emptyResponse });

    const result = await get_investments_list();

    expect(result.investments_list).toEqual([]);
    expect(result.investments_list).toHaveLength(0);
  });

  it("deve retornar corretamente os dados de cada investimento", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_investments_list();

    expect(result.investments_list[0]).toEqual({
      name: "CDB Banco X",
      type: "Fixed Income",
      invested: 1500.5,
      account_name: "Conta corrente",
    });
  });

  it("deve propagar erros retornados pela API", async () => {
    const error = new Error("Falha ao buscar lista de investimentos");

    vi.mocked(api.get).mockRejectedValueOnce(error);

    await expect(get_investments_list()).rejects.toBe(error);
  });
});

describe("get_investment_types", () => {
  const responseData = {
    investment_type_list: ["Fixed Income", "Variable Income", "Funds", "Other"],
  };

  it("deve chamar o endpoint get_investment_types corretamente", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    await get_investment_types();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith("/api/income_page/investment_types/");
  });

  it("deve retornar os dados da resposta da API", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_investment_types();

    expect(result).toEqual(responseData);
  });

  it("deve retornar uma lista vazia quando não houver tipos de investimento", async () => {
    const emptyResponse = {
      investment_type_list: [],
    };

    vi.mocked(api.get).mockResolvedValue({ data: emptyResponse });

    const result = await get_investment_types();

    expect(result.investment_type_list).toEqual([]);
    expect(result.investment_type_list).toHaveLength(0);
  });

  it("deve retornar corretamente os tipos de investimento", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_investment_types();

    expect(result.investment_type_list).toContain("Fixed Income");
    expect(result.investment_type_list).toContain("Variable Income");
    expect(result.investment_type_list).toContain("Funds");
    expect(result.investment_type_list).toContain("Other");
  });

  it("deve propagar erros retornados pela API", async () => {
    const error = new Error("Falha ao buscar tipos de investimento");

    vi.mocked(api.get).mockRejectedValueOnce(error);

    await expect(get_investment_types()).rejects.toBe(error);
  });
});

describe("get_total_invested", () => {
  it("deve chamar o endpoint get_total_invested corretamente", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { total_invested: 5000 },
    });

    await get_total_invested();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith("/api/income_page/total_invested/");
  });

  it("deve retornar os dados da resposta da API", async () => {
    const responseData = { total_invested: 7500 };

    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_total_invested();

    expect(result).toEqual(responseData);
  });

  it("deve retornar zero quando não houver investimentos", async () => {
    const responseData = { total_invested: 0 };

    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_total_invested();

    expect(result.total_invested).toBe(0);
  });

  it("deve retornar valores decimais corretamente", async () => {
    const responseData = { total_invested: 12345.67 };

    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_total_invested();

    expect(result.total_invested).toBe(12345.67);
  });

  it("deve propagar erros retornados pela API", async () => {
    const error = new Error("Falha ao buscar total investido");

    vi.mocked(api.get).mockRejectedValueOnce(error);

    await expect(get_total_invested()).rejects.toBe(error);
  });
});

describe("get_investments_list_by_type", () => {
  const responseData = {
    investments_list_by_type: [
      {
        type: "Fixed Income",
        invested: 5000.5,
      },
      {
        type: "Variable Income",
        invested: 3500.75,
      },
      {
        type: "Funds",
        invested: 2000,
      },
    ],
  };

  it("deve chamar o endpoint get_investments_list_by_type corretamente", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    await get_investments_list_by_type();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith(
      "/api/income_page/investments_list_by_type/",
    );
  });

  it("deve retornar os dados da resposta da API", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_investments_list_by_type();

    expect(result).toEqual(responseData);
  });

  it("deve retornar uma lista vazia quando não houver investimentos", async () => {
    const emptyResponse = {
      investments_list_by_type: [],
    };

    vi.mocked(api.get).mockResolvedValue({ data: emptyResponse });

    const result = await get_investments_list_by_type();

    expect(result.investments_list_by_type).toEqual([]);
    expect(result.investments_list_by_type).toHaveLength(0);
  });

  it("deve retornar corretamente os tipos e valores investidos", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_investments_list_by_type();

    expect(result.investments_list_by_type[0]).toEqual({
      type: "Fixed Income",
      invested: 5000.5,
    });

    expect(result.investments_list_by_type[1]).toEqual({
      type: "Variable Income",
      invested: 3500.75,
    });
  });

  it("deve retornar valores decimais corretamente", async () => {
    const decimalResponse = {
      investments_list_by_type: [
        {
          type: "Fixed Income",
          invested: 1234.56,
        },
      ],
    };

    vi.mocked(api.get).mockResolvedValue({ data: decimalResponse });

    const result = await get_investments_list_by_type();

    expect(result.investments_list_by_type[0].invested).toBe(1234.56);
  });

  it("deve propagar erros retornados pela API", async () => {
    const error = new Error("Falha ao buscar investimentos por tipo");

    vi.mocked(api.get).mockRejectedValueOnce(error);

    await expect(get_investments_list_by_type()).rejects.toBe(error);
  });
});

describe("get_investments_list_by_account", () => {
  const responseData = {
    investments_list_by_account: [
      {
        account_name: "Conta Nubank",
        invested: 5000.5,
      },
      {
        account_name: "Conta Inter",
        invested: 3500.75,
      },
      {
        account_name: "Conta XP",
        invested: 2000,
      },
    ],
  };

  it("deve chamar o endpoint get_investments_list_by_account corretamente", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    await get_investments_list_by_account();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith(
      "/api/income_page/investments_list_by_account/",
    );
  });

  it("deve retornar os dados da resposta da API", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_investments_list_by_account();

    expect(result).toEqual(responseData);
  });

  it("deve retornar uma lista vazia quando não houver investimentos", async () => {
    const emptyResponse = {
      investments_list_by_account: [],
    };

    vi.mocked(api.get).mockResolvedValue({ data: emptyResponse });

    const result = await get_investments_list_by_account();

    expect(result.investments_list_by_account).toEqual([]);
    expect(result.investments_list_by_account).toHaveLength(0);
  });

  it("deve retornar corretamente os nomes das contas e valores investidos", async () => {
    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_investments_list_by_account();

    expect(result.investments_list_by_account[0]).toEqual({
      account_name: "Conta Nubank",
      invested: 5000.5,
    });

    expect(result.investments_list_by_account[1]).toEqual({
      account_name: "Conta Inter",
      invested: 3500.75,
    });
  });

  it("deve retornar valores decimais corretamente", async () => {
    const decimalResponse = {
      investments_list_by_account: [
        {
          account_name: "Conta Nubank",
          invested: 1234.56,
        },
      ],
    };

    vi.mocked(api.get).mockResolvedValue({ data: decimalResponse });

    const result = await get_investments_list_by_account();

    expect(result.investments_list_by_account[0].invested).toBe(1234.56);
  });

  it("deve propagar erros retornados pela API", async () => {
    const error = new Error("Falha ao buscar investimentos por conta");

    vi.mocked(api.get).mockRejectedValueOnce(error);

    await expect(get_investments_list_by_account()).rejects.toBe(error);
  });
});

describe("get_income_total_fixed_variable", () => {
  it("deve chamar o endpoint get_income_total_fixed_variable corretamente", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: {
        total: 5000,
        fixed: 3500,
        variable: 1500,
      },
    });

    await get_income_total_fixed_variable();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith(
      "/api/income_page/income_total_fixed_variable/",
    );
  });

  it("deve retornar os dados da resposta da API", async () => {
    const responseData = {
      total: 5000,
      fixed: 3500,
      variable: 1500,
    };

    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_income_total_fixed_variable();

    expect(result).toEqual(responseData);
  });

  it("deve retornar valores zerados quando não houver receitas", async () => {
    const responseData = {
      total: 0,
      fixed: 0,
      variable: 0,
    };

    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_income_total_fixed_variable();

    expect(result).toEqual(responseData);
  });

  it("deve retornar corretamente apenas receitas fixas", async () => {
    const responseData = {
      total: 3000,
      fixed: 3000,
      variable: 0,
    };

    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_income_total_fixed_variable();

    expect(result.fixed).toBe(3000);
    expect(result.variable).toBe(0);
    expect(result.total).toBe(3000);
  });

  it("deve retornar corretamente apenas receitas variáveis", async () => {
    const responseData = {
      total: 1500,
      fixed: 0,
      variable: 1500,
    };

    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_income_total_fixed_variable();

    expect(result.fixed).toBe(0);
    expect(result.variable).toBe(1500);
    expect(result.total).toBe(1500);
  });

  it("deve retornar valores decimais corretamente", async () => {
    const responseData = {
      total: 4250.75,
      fixed: 3000.5,
      variable: 1250.25,
    };

    vi.mocked(api.get).mockResolvedValue({ data: responseData });

    const result = await get_income_total_fixed_variable();

    expect(result.total).toBe(4250.75);
    expect(result.fixed).toBe(3000.5);
    expect(result.variable).toBe(1250.25);
  });

  it("deve propagar erros retornados pela API", async () => {
    const error = new Error("Falha ao buscar total de receitas");

    vi.mocked(api.get).mockRejectedValueOnce(error);

    await expect(get_income_total_fixed_variable()).rejects.toBe(error);
  });
});
