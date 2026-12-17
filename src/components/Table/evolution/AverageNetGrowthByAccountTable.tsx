import { Table, Text, Center, Stack, Box, Group } from "@mantine/core";
import { formatCurrency } from "../../../utils/formatCurrency";
import type { GrowthByAccount } from "../../../types/evolution/evolutionType";

interface AverageNetGrowthByAccountTableProps {
  data: GrowthByAccount[];
}

const AverageNetGrowthByAccountTable = ({
  data,
}: AverageNetGrowthByAccountTableProps) => {
  const totalGrowth = data.reduce(
    (total, account) => total + account.average_growth,
    0,
  );

  const colors = [
    "#205c76",
    "#a58a51",
    "#8cb75e",
    "#8B6FA8",
    "#C4775A",
    "#5D9B91",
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
        {data.length > 0 ? (
          data.map((account, index) => (
            <Table.Tr key={account.account_name}>
              <Table.Td>
                <Group gap="sm">
                  <Box
                    w={10}
                    h={10}
                    style={{
                      backgroundColor: colors[index % colors.length],
                      borderRadius: 3,
                      flexShrink: 0,
                    }}
                  />
                  <Text size="xs" fw={500}>
                    {account.account_name}
                  </Text>
                </Group>
              </Table.Td>

              <Table.Td style={{ textAlign: "right" }}>
                <Text
                  c={account.average_growth >= 0 ? "#174A3D" : "#C05050"}
                  size="xs"
                  fw={600}
                >
                  {formatCurrency(account.average_growth)}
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
                    No growth data found
                  </Text>
                  <Text size="xs" c="dimmed" ta="center">
                    Your average account growth will appear here when you have
                    monthly balance history.
                  </Text>
                </Stack>
              </Center>
            </Table.Td>
          </Table.Tr>
        )}

        {data.length > 0 && (
          <Table.Tr>
            <Table.Td
              style={{
                textAlign: "left",
                backgroundColor: "#E8F3EC",
                borderTopLeftRadius: "var(--mantine-radius-md)",
                borderBottomLeftRadius: "var(--mantine-radius-md)",
              }}
            >
              <Text c="#174A3D" size="xs" fw={500}>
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
              <Text
                c={totalGrowth >= 0 ? "#174A3D" : "#C05050"}
                size="xs"
                fw={600}
              >
                {formatCurrency(totalGrowth)}
              </Text>
            </Table.Td>
          </Table.Tr>
        )}
      </Table.Tbody>
    </Table>
  );
};

export default AverageNetGrowthByAccountTable;
