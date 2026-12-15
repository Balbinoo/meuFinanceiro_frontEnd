import { Table, Text, Center, Stack, Box, Group } from "@mantine/core";
import { formatCurrency } from "../../../utils/formatCurrency";

const AverageNetGrowthByAccountTable = () => {
  const elements = [
    { color: "#205c76", banco: "Banco do Brasil", amount: 14000 },
    { color: "#a58a51", banco: "Caixa", amount: 72500 },
    { color: "#8cb75e", banco: "Nubank", amount: 48000 },
  ];

  return (
    <Table
      withTableBorder={false}
      withColumnBorders={false}
      withRowBorders={false}
      verticalSpacing="xs"
      horizontalSpacing="xs"
    >
      <Table.Tbody>
        {elements.length > 0 ? (
          elements.map((element) => (
            <Table.Tr key={element.banco}>
              <Table.Td>
                <Group gap="sm">
                  <Box
                    w={10}
                    h={10}
                    style={{
                      backgroundColor: element.color,
                      borderRadius: 3,
                      flexShrink: 0,
                    }}
                  />
                  <Text size="xs" fw={500}>
                    {element.banco}
                  </Text>
                </Group>
              </Table.Td>
              <Table.Td style={{ textAlign: "right" }}>
                <Text c={"#174A3D"} size="xs" fw={600}>
                  {formatCurrency(element.amount)}
                </Text>
              </Table.Td>
            </Table.Tr>
          ))
        ) : (
          <Table.Tr>
            <Table.Td colSpan={2}>
              <Center py="xl">
                <Stack align="center">
                  <Text size="sm" fw={500} c="dimmed">
                    No spending data found
                  </Text>
                  <Text size="xs" c="dimmed" ta="center">
                    Your average spending by category will appear here.
                  </Text>
                </Stack>
              </Center>
            </Table.Td>
          </Table.Tr>
        )}
        <Table.Tr>
          <Table.Td
            style={{
              textAlign: "left",
              backgroundColor: "#E8F3EC",
              borderTopLeftRadius: "var(--mantine-radius-md)",
              borderBottomLeftRadius: "var(--mantine-radius-md)",
            }}
          >
            <Text c={"#174A3D"} size="xs" fw={500}>
              Combined
            </Text>
          </Table.Td>
          <Table.Td
            style={{
              textAlign: "right",
              backgroundColor: "#E8F3EC",
              borderTopRightRadius: "var(--mantine-radius-md)",
              borderBottomRightRadius: "var(--mantine-radius-md)",
            }}
          >
            <Text c={"#174A3D"} size="xs" fw={600}>
              {formatCurrency(1500000)}
            </Text>
          </Table.Td>
        </Table.Tr>
      </Table.Tbody>
    </Table>
  );
};

export default AverageNetGrowthByAccountTable;
