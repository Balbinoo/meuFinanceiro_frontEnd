import { Badge, Table, Text } from "@mantine/core";
import type { investments } from "../../../types/income/incomeType";
import { formatCurrency } from "../../../utils/formatCurrency";

const elements = [
  {
    name: <Text size="xs"> VTI - US stocks</Text>,
    type: (
      <Badge c={"#20765B"} bg={"#EAF3ED"} size="xs">
        Variable Income
      </Badge>
    ),
    account: <Text size="xs"> Banco do Brasil </Text>,
    amount: (
      <Text fw={600} size="xs" c={"#20765B"}>
        +R$20,000.00
      </Text>
    ),
  },
  {
    name: <Text size="xs"> FXAIX - S&P 500</Text>,
    type: (
      <Badge c={"#20765B"} bg={"#EAF3ED"} size="xs">
        Funds
      </Badge>
    ),
    account: <Text size="xs"> Rico </Text>,
    amount: (
      <Text fw={600} size="xs" c={"#20765B"}>
        +R$14,000.00
      </Text>
    ),
  },
  {
    name: <Text size="xs"> VXUS - International stocks</Text>,
    type: (
      <Badge c={"#20765B"} bg={"#EAF3ED"} size="xs">
        Variable Income
      </Badge>
    ),
    account: <Text size="xs"> Caixa </Text>,
    amount: (
      <Text fw={600} size="xs" c={"#20765B"}>
        +R$10,000
      </Text>
    ),
  },
  {
    name: <Text size="xs"> US - Treasury bills</Text>,
    type: (
      <Badge c={"#20765B"} bg={"#EAF3ED"} size="xs">
        Fixed Income
      </Badge>
    ),
    account: <Text size="xs"> Banco do Brasil </Text>,
    amount: (
      <Text fw={600} size="xs" c={"#20765B"}>
        +R$8,000.00
      </Text>
    ),
  },
  {
    name: <Text size="xs"> FXNAX - US bonds</Text>,
    type: (
      <Badge c={"#20765B"} bg={"#EAF3ED"} size="xs">
        Funds
      </Badge>
    ),
    account: <Text size="xs"> Banco do Brasil </Text>,
    amount: (
      <Text fw={600} size="xs" c={"#20765B"}>
        +R$6,000.00
      </Text>
    ),
  },
  {
    name: <Text size="xs"> Money market fund</Text>,
    type: (
      <Badge c={"#20765B"} bg={"#EAF3ED"} size="xs">
        Funds
      </Badge>
    ),
    account: <Text size="xs"> Banco do Brasil </Text>,
    amount: (
      <Text fw={600} size="xs" c={"#20765B"}>
        +R$2,000.00
      </Text>
    ),
  },
];

interface investmentsTableProps {
  data: investments[];
}

const InvestmentTableChart = ({ data }: investmentsTableProps) => {
  const rows = data.map((element) => (
    <Table.Tr>
      <Table.Td>
        <Text size="xs" c="dimmed">
          {element.name}
        </Text>
      </Table.Td>
      <Table.Td>
        <Text size="xs">{element.type}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="xs">{element.account_name}</Text>
      </Table.Td>
      <Table.Td>
        <Text fw={600} size="xs">
          {formatCurrency(element.invested)}
        </Text>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Table
      horizontalSpacing="md"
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
              Name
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
              Amount
            </Text>
          </Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>{rows}</Table.Tbody>
    </Table>
  );
};

export default InvestmentTableChart;
