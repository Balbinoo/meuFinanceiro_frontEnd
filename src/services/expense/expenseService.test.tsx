import { describe, it, expect, vi, beforeEach } from "vitest";
import { api } from "../api";
import {
  get_expected_month_expense,
  get_expected_fixed_expense,
  get_expected_variable_expense,
  get_fixed_expenses,
  get_variable_expenses,
  get_expenses_by_category,
} from "./expenseService";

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

describe("get_expected_month_expense", () => {
  it("deve chamar o endpoint correto", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { expected_month_expense: 200 },
    });

    await get_expected_month_expense();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith(
      "/api/expenses_page/expected_expenses/",
    );
  });

  it("deve retornar os dados da resposta da API", async () => {
    const responseData = {
      expected_month_expense: 200,
    };

    vi.mocked(api.get).mockResolvedValue({
      data: responseData,
    });

    const result = await get_expected_month_expense();

    expect(result).toEqual(responseData);
  });

  it("deve retornar zero quando não houver despesas", async () => {
    const responseData = {
      expected_month_expense: 0,
    };

    vi.mocked(api.get).mockResolvedValue({
      data: responseData,
    });

    const result = await get_expected_month_expense();

    expect(result.expected_month_expense).toBe(0);
  });

  it("deve retornar valores decimais corretamente", async () => {
    const responseData = {
      expected_month_expense: 123.45,
    };

    vi.mocked(api.get).mockResolvedValue({
      data: responseData,
    });

    const result = await get_expected_month_expense();

    expect(result.expected_month_expense).toBe(123.45);
  });

  it("deve propagar erros retornados pela API get_expected_month_expense", async () => {
    const error = new Error("Falha ao buscar despesas previstas");

    vi.mocked(api.get).mockRejectedValueOnce(error);

    await expect(get_expected_month_expense()).rejects.toBe(error);
  });
});

describe("get_expected_fixed_expense", () => {
  it("deve chamar o endpoint correto", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { expected_fixed_expense: 200 },
    });

    await get_expected_fixed_expense();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith("/api/expenses_page/expected_fixed/");
  });

  it("deve retornar os dados recebidos da API", async () => {
    const expectedExpense = { expected_fixed_expense: 200 };

    vi.mocked(api.get).mockResolvedValue({
      data: expectedExpense,
    });

    const result = await get_expected_fixed_expense();

    expect(result).toEqual(expectedExpense);
  });

  it("deve retornar zero quando não houver despesas fixas", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { expected_fixed_expense: 0 },
    });

    const result = await get_expected_fixed_expense();

    expect(result).toEqual({ expected_fixed_expense: 0 });
  });

  it("deve propagar o erro quando a API get_expected_fixed_expense falhar", async () => {
    const error = new Error("Erro ao buscar despesas fixas");

    vi.mocked(api.get).mockRejectedValue(error);

    await expect(get_expected_fixed_expense()).rejects.toThrow(
      "Erro ao buscar despesas fixas",
    );
  });
});

describe("get_expected_variable_expense", () => {
  it("deve chamar o endpoint correto", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { expected_variable_expense: 300 },
    });

    await get_expected_variable_expense();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith(
      "/api/expenses_page/expected_variable/",
    );
  });

  it("deve retornar os dados recebidos da API", async () => {
    const expectedExpense = { expected_variable_expense: 300 };

    vi.mocked(api.get).mockResolvedValue({
      data: expectedExpense,
    });

    const result = await get_expected_variable_expense();

    expect(result).toEqual(expectedExpense);
  });

  it("deve retornar zero quando não houver despesas variáveis", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { expected_variable_expense: 0 },
    });

    const result = await get_expected_variable_expense();

    expect(result).toEqual({ expected_variable_expense: 0 });
  });

  it("deve propagar o erro quando a API falhar", async () => {
    const error = new Error("Erro ao buscar despesas variáveis");

    vi.mocked(api.get).mockRejectedValue(error);

    await expect(get_expected_variable_expense()).rejects.toThrow(
      "Erro ao buscar despesas variáveis",
    );
  });
});

describe("get_fixed_expenses", () => {
  it("deve chamar o endpoint correto com período undefined", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { fixed_expenses: [] },
    });

    await get_fixed_expenses();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith("/api/expenses_page/fixed_expenses/", {
      params: {
        period: undefined,
      },
    });
  });

  it("deve passar o período como parâmetro", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { fixed_expenses: [] },
    });

    await get_fixed_expenses("January 2026");

    expect(api.get).toHaveBeenCalledWith("/api/expenses_page/fixed_expenses/", {
      params: {
        period: "January 2026",
      },
    });
  });

  it("deve passar undefined quando o período for null", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { fixed_expenses: [] },
    });

    await get_fixed_expenses(null);

    expect(api.get).toHaveBeenCalledWith("/api/expenses_page/fixed_expenses/", {
      params: {
        period: undefined,
      },
    });
  });

  it("deve retornar os dados recebidos da API", async () => {
    const expenses = {
      fixed_expenses: [
        {
          store: "Aluguel",
          name: "Aluguel mensal",
          category: "Housing",
          type: "Fixed",
          date: "2026-01-05",
          amount: 1500,
          account_name: "Banco do Brasil",
        },
      ],
    };

    vi.mocked(api.get).mockResolvedValue({
      data: expenses,
    });

    const result = await get_fixed_expenses();

    expect(result).toEqual(expenses);
  });

  it("deve retornar uma lista vazia quando não houver despesas fixas", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { fixed_expenses: [] },
    });

    const result = await get_fixed_expenses();

    expect(result).toEqual({ fixed_expenses: [] });
  });

  it("deve propagar o erro quando a API falhar", async () => {
    const error = new Error("Erro ao buscar despesas fixas");

    vi.mocked(api.get).mockRejectedValue(error);

    await expect(get_fixed_expenses()).rejects.toThrow(
      "Erro ao buscar despesas fixas",
    );
  });
});

describe("get_variable_expenses", () => {
  it("deve chamar o endpoint correto", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { months: [] },
    });

    await get_variable_expenses();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith(
      "/api/expenses_page/variable_expenses/",
    );
  });

  it("deve retornar os dados recebidos da API", async () => {
    const expenses = {
      months: [
        { month: "Sep", year: 2026, total: 300 },
        { month: "Oct", year: 2026, total: 450 },
        { month: "Nov", year: 2026, total: 200 },
        { month: "Dec", year: 2026, total: 500 },
      ],
    };

    vi.mocked(api.get).mockResolvedValue({
      data: expenses,
    });

    const result = await get_variable_expenses();

    expect(result).toEqual(expenses);
  });

  it("deve retornar meses com total zero quando não houver despesas", async () => {
    const expenses = {
      months: [
        { month: "Sep", year: 2026, total: 0 },
        { month: "Oct", year: 2026, total: 0 },
        { month: "Nov", year: 2026, total: 0 },
        { month: "Dec", year: 2026, total: 0 },
      ],
    };

    vi.mocked(api.get).mockResolvedValue({
      data: expenses,
    });

    const result = await get_variable_expenses();

    expect(result).toEqual(expenses);
  });

  it("deve propagar o erro quando a API falhar", async () => {
    const error = new Error("Erro ao buscar despesas variáveis");

    vi.mocked(api.get).mockRejectedValue(error);

    await expect(get_variable_expenses()).rejects.toThrow(
      "Erro ao buscar despesas variáveis",
    );
  });
});

describe("get_expenses_by_category", () => {
  it("deve chamar o endpoint correto", async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: { months: [], expenses: {} },
    });

    await get_expenses_by_category();

    expect(api.get).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledWith(
      "/api/expenses_page/expenses_by_category/",
    );
  });

  it("deve retornar os dados recebidos da API", async () => {
    const expenses = {
      months: [
        { key: "2026-08", label: "August" },
        { key: "2026-09", label: "September" },
        { key: "2026-10", label: "October" },
        { key: "2026-11", label: "November" },
        { key: "2026-12", label: "December" },
      ],
      expenses: {
        Food: {
          "2026-08": 250,
          "2026-09": 300,
          "2026-10": 200,
          "2026-11": 350,
          "2026-12": 400,
        },
        Transport: {
          "2026-08": 100,
          "2026-09": 150,
          "2026-10": 120,
          "2026-11": 180,
          "2026-12": 200,
        },
        Housing: {
          "2026-08": 1000,
          "2026-09": 1000,
          "2026-10": 1000,
          "2026-11": 1000,
          "2026-12": 1000,
        },
      },
    };

    vi.mocked(api.get).mockResolvedValue({
      data: expenses,
    });

    const result = await get_expenses_by_category();

    expect(result).toEqual(expenses);
  });

  it("deve retornar os meses e categorias sem despesas", async () => {
    const expenses = {
      months: [
        { key: "2026-08", label: "August" },
        { key: "2026-09", label: "September" },
        { key: "2026-10", label: "October" },
        { key: "2026-11", label: "November" },
        { key: "2026-12", label: "December" },
      ],
      expenses: {
        Food: {
          "2026-08": 0,
          "2026-09": 0,
          "2026-10": 0,
          "2026-11": 0,
          "2026-12": 0,
        },
        Transport: {
          "2026-08": 0,
          "2026-09": 0,
          "2026-10": 0,
          "2026-11": 0,
          "2026-12": 0,
        },
      },
    };

    vi.mocked(api.get).mockResolvedValue({
      data: expenses,
    });

    const result = await get_expenses_by_category();

    expect(result).toEqual(expenses);
  });

  it("deve propagar o erro quando a API falhar", async () => {
    const error = new Error("Erro ao buscar despesas por categoria");

    vi.mocked(api.get).mockRejectedValue(error);

    await expect(get_expenses_by_category()).rejects.toThrow(
      "Erro ao buscar despesas por categoria",
    );
  });
});
