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
          <Group gap="sm" w="100%" align="center" wrap="nowrap">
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
        <Table.Td>
          {<Text size="xs"> {formatDate(element.date)} </Text>}
        </Table.Td>
        <Table.Td>
          <Text fw={600} size="xs">
            {formatCurrency(element.amount)}
          </Text>
        </Table.Td>
      </Table.Tr>
    );
  });

  return (
    <Table
      horizontalSpacing="xs"
      verticalSpacing="sm"
      styles={{
        th: { textAlign: "left" },
        td: { textAlign: "left" },
      }}
    >
      <Table.Thead>
        <Table.Tr bg={"#F3F5F0"}>
          <Table.Th>
            <Text fw={300} size="xs">
              Category
            </Text>
          </Table.Th>
          <Table.Th>
            <Text fw={300} size="xs">
              Name
            </Text>
          </Table.Th>
          <Table.Th>
            <Text fw={300} size="xs">
              Date
            </Text>
          </Table.Th>
          <Table.Th>
            <Text fw={300} size="xs">
              Amount
            </Text>
          </Table.Th>
        </Table.Tr>
      </Table.Thead>

      <Table.Tbody>{rows}</Table.Tbody>
    </Table>
  );
};

export default FixedExpensesTable;
