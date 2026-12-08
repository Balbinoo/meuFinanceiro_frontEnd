import { Badge, Group, Stack, Table, Text } from "@mantine/core";
import type { incomes } from "../../../types/income/incomeType";
import { formatCurrency } from "../../../utils/formatCurrency";
import { getCategoryIcon } from "../../../utils/categories";
import { formatDate } from "../../../utils/date";

export interface IncomeListProps {
  data: incomes[];
}

const IncomeLedgerTable = ({ data }: IncomeListProps) => {
  const rows = data.map((element) => (
    <Table.Tr>
      <Table.Td>
        {
          <Group gap="sm" align="center" w="100%">
            {getCategoryIcon(element.category)}
            <Stack gap={4} align="flex-start">
              <Text size="xs">{element.origin}</Text>
            </Stack>
          </Group>
        }
      </Table.Td>
      <Table.Td>
        <Text size="xs">{element.category}</Text>
      </Table.Td>
      <Table.Td>
        <Badge c={"#20765B"} bg={"#EAF3ED"} size="xs">
          {element.type}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Text size="xs"> {element.account_name} </Text>
      </Table.Td>
      <Table.Td>{<Text size="xs"> {formatDate(element.date)} </Text>}</Table.Td>
      <Table.Td>
        <Text fw={600} size="xs" c={"#20765B"}>
          {formatCurrency(element.amount)}
        </Text>
      </Table.Td>
    </Table.Tr>
  ));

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
              Origin
            </Text>
          </Table.Th>
          <Table.Th>
            <Text fw={300} size="xs">
              Category
            </Text>
          </Table.Th>
          <Table.Th>
            <Text fw={300} size="xs">
              Type
            </Text>
          </Table.Th>
          <Table.Th>
            <Text fw={300} size="xs">
              Account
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

export default IncomeLedgerTable;
