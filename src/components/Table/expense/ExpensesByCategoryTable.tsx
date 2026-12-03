import { Group, Stack, Table, Text } from "@mantine/core";
import type { ExpenseByCategoryResponse } from "../../../types/expense/expenseType";
import { formatCurrency } from "../../../utils/formatCurrency";
import { categoryInfo, getCategoryIcon } from "../../../utils/categories";

interface ExpensesTableProps {
  data: ExpenseByCategoryResponse;
}

const ExpensesByCategoryTable = ({ data }: ExpensesTableProps) => {
  if (!data || !data.months || !data.variable_expenses) {
    return (
      <Text c="dimmed" size="sm">
        No expense data available.
      </Text>
    );
  }

  const categories = Object.entries(data.variable_expenses);

  // Calcula o total de todas as categorias para cada mês.
  const monthlyTotals = data.months.map((month) => {
    return categories.reduce((sum, [, values]) => {
      return sum + (values[month.key] ?? 0);
    }, 0);
  });

  // Retorna cada linha da table
  const rows = categories.map(([category, values]) => {
    const info = categoryInfo[category] ?? {
      label: category,
      description: "Variable expenses",
    };

    return (
      <Table.Tr key={category}>
        <Table.Td>
          <Group gap="xs" align="center" wrap="nowrap">
            {getCategoryIcon(category)}
            <Stack gap={4}>
              <Text size="xs">{info.label}</Text>
              <Text c="dimmed" size="xs">
                {info.description}
              </Text>
            </Stack>
          </Group>
        </Table.Td>

        {data.months.map((month) => (
          <Table.Td key={month.key}>
            <Text size="xs">{formatCurrency(values[month.key] ?? 0)}</Text>
          </Table.Td>
        ))}
      </Table.Tr>
    );
  });

  return (
    <Table
      horizontalSpacing="md"
      verticalSpacing="sm"
      styles={{
        th: { textAlign: "left" },
        td: { textAlign: "left" },
        tr: {
          transition: "background-color 150ms ease",
        },
      }}
    >
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Category</Table.Th>
          {data.months.map((month) => (
            <Table.Th key={month.key}>
              {month.label} {month.key.slice(0, 4)}
            </Table.Th>
          ))}
        </Table.Tr>
      </Table.Thead>

      <Table.Tbody>
        {rows}

        <Table.Tr>
          <Table.Td>
            <Text size="sm" fw={700}>
              Total variable spending
            </Text>
          </Table.Td>

          {monthlyTotals.map((total, index) => (
            <Table.Td key={data.months[index].key}>
              <Text size="sm" fw={700}>
                {formatCurrency(total)}
              </Text>
            </Table.Td>
          ))}
        </Table.Tr>
      </Table.Tbody>
    </Table>
  );
};

export default ExpensesByCategoryTable;
