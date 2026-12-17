import { Table, Text, Center, Stack, Box, Group } from "@mantine/core";

import { formatCurrency } from "../../../utils/formatCurrency";
import type { AverageByCategory } from "../../../types/evolution/evolutionType";
import { getCategoryColor } from "../../../constants/categoryColors";

interface TableDataProps {
  data: AverageByCategory[];
}

const AverageSpendingByCategoryTable = ({ data }: TableDataProps) => {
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
        {data.length > 0 ? (
          data.map((element) => (
            <Table.Tr key={element.category}>
              <Table.Td>
                <Group gap="sm">
                  <Box
                    w={10}
                    h={10}
                    style={{
                      backgroundColor: getCategoryColor(element.category),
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
                  {formatCurrency(element.average_spending)}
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
