import { Table, Text, Center, Stack, Box, Group } from "@mantine/core";
import { formatCurrency } from "../../../utils/formatCurrency";

const AverageSpendingByCategoryTable = () => {
  const elements = [
    { color: "#20765B", category: "Housing", amount: 1400 },
    { color: "#A9CBB6", category: "Food", amount: 725 },
    { color: "#D7C8A8", category: "Shopping", amount: 480 },
    { color: "#7D9C88", category: "Transport", amount: 328 },
    { color: "#B59980", category: "Health", amount: 255 },
    { color: "#B8A0C9", category: "Entertainment", amount: 249 },
    { color: "#D98C8C", category: "Education", amount: 192 },
  ];

  return (
    <Table
      withTableBorder={false}
      withColumnBorders={false}
      withRowBorders={false}
      highlightOnHover
      verticalSpacing="xs"
      horizontalSpacing="xs"
    >
      <Table.Tbody>
        {elements.length > 0 ? (
          elements.map((element) => (
            <Table.Tr key={element.category}>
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
                    {element.category}
                  </Text>
                </Group>
              </Table.Td>

              <Table.Td style={{ textAlign: "right" }}>
                <Text size="xs" fw={600}>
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
      </Table.Tbody>
    </Table>
  );
};

export default AverageSpendingByCategoryTable;
