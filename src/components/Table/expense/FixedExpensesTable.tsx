import { Group, Stack, Table, Text } from "@mantine/core";
import type { expenses } from "../../../types/expense/expenseType";
import { categoryInfo, getCategoryIcon } from "../../../utils/categories";
import { formatCurrency } from "../../../utils/formatCurrency";
import { formatDate } from "../../../utils/date";

interface FixedExpensesTableProps {
  data: expenses[];
}

const FixedExpensesTable = ({ data }: FixedExpensesTableProps) => {
  const total = data.reduce((sum, element) => {
    return sum + Number(element.amount);
  }, 0);

  const rows = data.map((element, index) => {
    const info = categoryInfo[element.category] ?? {
      label: element.category,
      description: "Variable expenses",
    };

    return (
      <Table.Tr key={`${element.category}-${element.name}-${index}`}>
        <Table.Td>
          <Group gap="xs" align="center" wrap="nowrap">
            {getCategoryIcon(element.category)}
            <Stack gap={4}>
              <Text size="xs">{info.label}</Text>
              <Text c="dimmed" size="xs">
                {info.description}
              </Text>
            </Stack>
          </Group>
        </Table.Td>

        <Table.Td>
          <Stack gap={4} align="flex-start">
            <Text size="xs" fw={600}>
              {element.store}
            </Text>
            <Text size="xs" c="dimmed">
              {element.name}
            </Text>
          </Stack>
        </Table.Td>
        <Table.Td>{formatDate(element.date)}</Table.Td>
        <Table.Td>{formatCurrency(element.amount)}</Table.Td>
      </Table.Tr>
    );
  });

  return (
    <Table
      mt={"xs"}
      horizontalSpacing="md"
      verticalSpacing="sm"
      styles={{
        th: { textAlign: "left" },
        td: { textAlign: "left" },
      }}
    >
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Category</Table.Th>
          <Table.Th>Name</Table.Th>
          <Table.Th>Date</Table.Th>
          <Table.Th>Amount</Table.Th>
        </Table.Tr>
      </Table.Thead>

      <Table.Tbody>
        {rows}

        <Table.Tr>
          <Table.Td colSpan={2}>
            <Text size="sm" fw={700}>
              Total fixed expending
            </Text>
          </Table.Td>
          <Table.Td>
            <Text size="sm" fw={700}>
              {formatCurrency(total)}
            </Text>
          </Table.Td>
        </Table.Tr>
      </Table.Tbody>
    </Table>
  );
};

export default FixedExpensesTable;
