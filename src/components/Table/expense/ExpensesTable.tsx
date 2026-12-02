import { Group, Table } from "@mantine/core";
import type { expenses } from "../../../types/expense/expenseType";
import { getCategoryIcon } from "../../../utils/categories";
import { formatCurrency } from "../../../utils/formatCurrency";
import { formatDate } from "../../../utils/date";

interface ExpensesTableProps {
  data: expenses[];
}

const ExpensesTable = ({ data }: ExpensesTableProps) => {
  const rows = data.map((element) => (
    <Table.Tr>
      <Table.Td>
        <Group gap="sm" align="center" wrap="nowrap">
          {getCategoryIcon(element.category)}
          {element.store}
        </Group>
      </Table.Td>

      <Table.Td>{element.name}</Table.Td>
      <Table.Td>{formatDate(element.date)}</Table.Td>
      <Table.Td>{formatCurrency(element.amount)}</Table.Td>
    </Table.Tr>
  ));

  return (
    <Table
      mt={"xl"}
      horizontalSpacing="md"
      verticalSpacing="sm"
      styles={{
        th: { textAlign: "left" },
        td: { textAlign: "left" },
      }}
    >
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Store</Table.Th>
          <Table.Th>Name</Table.Th>
          <Table.Th>Date</Table.Th>
          <Table.Th>Amount</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>{rows}</Table.Tbody>
    </Table>
  );
};

export default ExpensesTable;
