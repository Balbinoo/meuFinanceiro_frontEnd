import { Badge, Group, Stack, Table, Text } from "@mantine/core";
import { IconBriefcase, IconDeviceLaptop } from "@tabler/icons-react";

const elements = [
  {
    origin: (
      <Group gap="sm" align="center" w="100%">
        <IconBriefcase size={16} color="black" />
        <Stack gap={4} align="flex-start">
          <Text size="xs">Linear Studio</Text>
        </Stack>
      </Group>
    ),
    category: <Text size="xs">Salary</Text>,
    type: (
      <Badge c={"#20765B"} bg={"#EAF3ED"} size="xs">
        Fixed
      </Badge>
    ),
    account: <Text size="xs"> Banco do Brasil </Text>,
    date: <Text size="xs"> Oct 22,2026 </Text>,
    amount: (
      <Text fw={600} size="xs" c={"#20765B"}>
        +R$5,800.00
      </Text>
    ),
  },
  {
    origin: (
      <Group gap="sm" align="center" w="100%">
        <IconDeviceLaptop size={16} color="black" />
        <Stack gap={4} align="flex-start">
          <Text size="xs">Freelance project</Text>
        </Stack>
      </Group>
    ),
    category: <Text size="xs">Freelance</Text>,
    type: (
      <Badge c={"#20765B"} bg={"#EAF3ED"} size="xs">
        Variable
      </Badge>
    ),
    account: <Text size="xs"> Rico </Text>,
    date: <Text size="xs"> Oct 19,2026 </Text>,
    amount: (
      <Text fw={600} size="xs" c={"#20765B"}>
        +R$1,000.00
      </Text>
    ),
  },
];

const TableChart6 = () => {
  const rows = elements.map((element) => (
    <Table.Tr>
      <Table.Td>{element.origin}</Table.Td>
      <Table.Td>{element.category}</Table.Td>
      <Table.Td>{element.type}</Table.Td>
      <Table.Td>{element.account}</Table.Td>
      <Table.Td>{element.date}</Table.Td>
      <Table.Td>{element.amount}</Table.Td>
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

export default TableChart6;
