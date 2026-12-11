export function formatCurrency(value: number | string): string {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export const formatAmount = (
  amount: string,
  transactionType: "income" | "expense",
) => {
  const formattedAmount = Number(amount).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return `${transactionType === "income" ? "+" : "-"}${formattedAmount}`;
};

export const judgeColor = (value: number) => {
  return value > 0 ? "#20765B" : "red";
};

export const judgeSignal = (value: number) => {
  return value > 0 ? "+" : " ";
};
