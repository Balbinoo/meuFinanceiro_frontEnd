import { CalendarDays, Plus } from "lucide-react";
import { Page } from "../layout/Page";
import {
  Badge,
  Stack,
  Title,
  Group,
  Text,
  Button,
  Card,
  SimpleGrid,
  Divider,
  Progress,
  Select,
  Box,
} from "@mantine/core";
import TableChart9 from "../components/Table/TableChart9";
import { useEffect, useState } from "react";

import {
  get_expected_fixed_income,
  get_expected_month_income,
  get_expected_variable_income,
  get_income_list,
} from "../services/income/incomeService";
import { formatCurrency } from "../utils/formatCurrency";
import { get_five_months_list } from "../services/transactions/transactionsService";
import type { incomes } from "../types/income/incomeType";
import IncomeLedgerTable from "../components/Table/income/IncomeLedgerTable";

const IncomePage = () => {
  const [loading, setLoading] = useState(true);
  const [monthsList, setMonthsList] = useState<string[]>([]);

  const [monthIncome, setMonthIncome] = useState(0);
  const [fixedIncome, setFixedIncome] = useState(0);
  const [variableIncome, setVariableIncome] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState<string | null>(() =>
    new Date().toLocaleString("en-US", { month: "long", year: "numeric" }),
  );
  const [incomeList, setIncomeList] = useState<incomes[]>();

  useEffect(() => {
    async function fetchDate() {
      setLoading(true);

      try {
        const [month, fixed, variable, monthsNames, incomeDataList] =
          await Promise.all([
            get_expected_month_income(),
            get_expected_fixed_income(),
            get_expected_variable_income(),
            get_five_months_list(),
            get_income_list(selectedPeriod),
          ]);
        setMonthIncome(month.expected_month_income);
        setFixedIncome(fixed.expected_fixed_income);
        setVariableIncome(variable.expected_variable_income);
        setMonthsList(monthsNames.last_five_months);
        setIncomeList(incomeDataList.income_list);
      } catch (error) {
        console.error("Error fetching filter data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDate();
  }, [selectedPeriod]);

  return (
    <Page>
      <Stack gap="xl" maw={1100} mx="auto">
        <Group justify="space-between" align="center" w="100%">
          {/* Left side */}
          <Stack gap={4} align="flex-start">
            <Title order={1}>Income</Title>
            <Text>
              Review money received and see how your investments are organized.
            </Text>
          </Stack>

          {/* Right side */}
          <Group gap="sm">
            <Button size="sm" bg="#20765B" leftSection={<Plus size={14} />}>
              Add income
            </Button>
          </Group>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 3 }}>
          <Card withBorder radius={"md"} padding="lg" bg={"#184F40"}>
            <Stack align="flex-start" gap={0}>
              <Text c={"white"} size="sm">
                Expected income this month
              </Text>
              <Title c={"white"} order={2} mt="sm">
                {formatCurrency(monthIncome)}
              </Title>
              <Text c={"white"} size="xs" mt="md">
                Salary - freelance - received in checking
              </Text>
            </Stack>
          </Card>

          <Card withBorder radius={"md"} padding="lg">
            <Stack align="flex-start" gap={0}>
              <Text c={"dimmed"} size="sm">
                Fixed recurring incomes
              </Text>
              <Title order={2} mt="sm">
                {formatCurrency(fixedIncome)}
              </Title>
              <Text c={"dimmed"} size="xs" mt="md">
                your work income salary
              </Text>
            </Stack>
          </Card>

          <Card withBorder radius={"md"} padding="lg">
            <Stack align="flex-start" gap={0}>
              <Text c={"dimmed"} size="sm">
                Estimated variable income
              </Text>
              <Title order={2} mt="sm">
                {formatCurrency(variableIncome)}
              </Title>
              <Text c={"dimmed"} size="xs" mt="md">
                income from different sources
              </Text>
            </Stack>
          </Card>
        </SimpleGrid>

        <SimpleGrid cols={12}>
          <Card
            withBorder
            radius={"md"}
            padding="lg"
            style={{ gridColumn: "span 8" }}
          >
            <Group justify="space-between" align="center" w="100%">
              {/* Left side */}
              <Stack gap={4} align="flex-start">
                <Title size={"lg"} order={2}>
                  Income Records
                </Title>
                <Text size="xs" c={"dimmed"}>
                  One row per income record.
                </Text>
              </Stack>

              {/* Right side */}
              <Group gap="sm">
                <Select
                  size="xs"
                  w={160}
                  placeholder="Select month"
                  leftSection={<CalendarDays size={14} />}
                  value={selectedPeriod}
                  onChange={setSelectedPeriod}
                  data={monthsList}
                />
              </Group>
            </Group>

            <Stack mt={10} gap="sm">
              <IncomeLedgerTable data={incomeList ?? []} />
            </Stack>

            <Divider mt={"xs"} />
            <Group justify="space-between" align="center" w="100%">
              <Text mt={15} size="xs" c={"dimmed"} ta="left">
                {incomeList?.length} income records
              </Text>
              <Text fw={600} mt={15} size="xs" ta="left" c={"#20765B"}>
                Total received{" "}
                {formatCurrency(
                  incomeList?.reduce(
                    (total, income) => total + income.amount,
                    0,
                  ) ?? 0,
                )}
              </Text>
            </Group>
          </Card>

          <Card
            withBorder
            radius={"md"}
            padding="lg"
            style={{ gridColumn: "span 4" }}
            bg={"#184F40"}
          >
            <Stack align="flex-start" gap={"md"}>
              <Text size="md" c={"white"}>
                Income received
              </Text>
              <Title c={"white"} order={2}>
                $6,800.00
              </Title>
            </Stack>
            <Progress.Root mt={"md"} radius="lg" size="md" w="100%">
              <Progress.Section value={(5000 / 6000) * 100} color="#D8ECE1" />

              <Progress.Section value={(1000 / 6000) * 100} color="#D3C29B" />
            </Progress.Root>

            <Group mt={"md"} justify="space-between" align="center" w="100%">
              <Group gap="md" align="center">
                <Box
                  w={10}
                  h={10}
                  style={{
                    backgroundColor: "#D8ECE1",
                    borderRadius: 3,
                    flexShrink: 0,
                  }}
                />
                <Text c={"white"}>Fixed</Text>
              </Group>
              <Text c={"white"}>$5800</Text>
            </Group>

            <Group mt={"md"} justify="space-between" align="center" w="100%">
              <Group gap="md" align="center">
                <Box
                  w={10}
                  h={10}
                  style={{
                    backgroundColor: "#D3C29B",
                    borderRadius: 3,
                    flexShrink: 0,
                  }}
                />
                <Text c={"white"}> Variable </Text>
              </Group>

              <Text c={"white"}> $1000</Text>
            </Group>

            <Text mt={"md"} size="xs" c={"white"}>
              Salary and freelance in everyday checking
            </Text>
          </Card>
        </SimpleGrid>

        <SimpleGrid cols={12}>
          <Card
            withBorder
            radius={"md"}
            padding="lg"
            style={{ gridColumn: "span 8" }}
          >
            <Group justify="space-between" align="center" w="100%">
              {/* Left side */}
              <Stack gap={4} align="flex-start">
                <Title size={"lg"} order={2}>
                  Investments
                </Title>
                <Text size="xs" c={"dimmed"}>
                  Holdings detail of your brokerage accounts.
                </Text>
              </Stack>

              {/* Right side */}
              <Group gap="sm">
                <Badge c={"#20765B"} bg={"#EAF3ED"}>
                  2 payments
                </Badge>
              </Group>
            </Group>

            <Stack mt={10} gap="sm">
              <Group gap="xs" justify="flex-start">
                <Select size="xs" w={120} placeholder="All accounts" />
                <Select size="xs" w={120} placeholder="All investment types" />
              </Group>
              <TableChart9 />
            </Stack>

            <Divider mt={"xs"} />
            <Group justify="space-between" align="center" w="100%">
              <Text mt={15} size="xs" c={"dimmed"} ta="left">
                6 holdins - 3 accounts
              </Text>
              <Text fw={600} mt={15} size="xs" ta="left" c={"#20765B"}>
                Total invested $60,000.00
              </Text>
            </Group>
          </Card>

          <Card
            withBorder
            radius={"md"}
            padding="lg"
            style={{ gridColumn: "span 4" }}
          >
            <Stack align="flex-start" gap={"md"}>
              <Text size="md">Total invested</Text>
              <Title order={2}>$60,000.00</Title>
            </Stack>
            <Divider mt={"md"} mb={"md"} />

            <Stack align="flex-start">
              <Title fw={600} order={6}>
                by investment type
              </Title>
            </Stack>

            <Progress.Root mt={"md"} radius="lg" size="md" w="100%">
              <Progress.Section value={(30000 / 60000) * 100} color="#20765B" />
              <Progress.Section value={(22000 / 60000) * 100} color="#85B39C" />
              <Progress.Section value={(8000 / 60000) * 100} color="#D3C29B" />
            </Progress.Root>

            <Group mt={"md"} justify="space-between" align="center" w="100%">
              <Group gap="md" align="center">
                <Box
                  w={10}
                  h={10}
                  style={{
                    backgroundColor: "#20765B",
                    borderRadius: 3,
                    flexShrink: 0,
                  }}
                />
                <Text size="xs" fw={300}>
                  Variable income
                </Text>
              </Group>
              <Text size="xs" fw={350}>
                $30000
              </Text>
            </Group>

            <Group mt={"md"} justify="space-between" align="center" w="100%">
              <Group gap="md" align="center">
                <Box
                  w={10}
                  h={10}
                  style={{
                    backgroundColor: "#85B39C",
                    borderRadius: 3,
                    flexShrink: 0,
                  }}
                />
                <Text size="xs" fw={300}>
                  Funds
                </Text>
              </Group>
              <Text size="xs" fw={350}>
                $22000
              </Text>
            </Group>

            <Group mt={"md"} justify="space-between" align="center" w="100%">
              <Group gap="md" align="center">
                <Box
                  w={10}
                  h={10}
                  style={{
                    backgroundColor: "#D3C29B",
                    borderRadius: 3,
                    flexShrink: 0,
                  }}
                />
                <Text size="xs" fw={300}>
                  Fixed income
                </Text>
              </Group>

              <Text size="xs" fw={350}>
                $8000
              </Text>
            </Group>

            <Divider mt={"md"} mb={"md"} />

            <Stack align="flex-start">
              <Title fw={600} order={6}>
                by account
              </Title>
            </Stack>

            <Progress.Root mt={"md"} radius="lg" size="md" w="100%">
              <Progress.Section value={(30000 / 60000) * 100} color="#20765B" />
              <Progress.Section value={(22000 / 60000) * 100} color="#85B39C" />
              <Progress.Section value={(8000 / 60000) * 100} color="#D3C29B" />
            </Progress.Root>

            <Group mt={"md"} justify="space-between" align="center" w="100%">
              <Group gap="md" align="center">
                <Box
                  w={10}
                  h={10}
                  style={{
                    backgroundColor: "#20765B",
                    borderRadius: 3,
                    flexShrink: 0,
                  }}
                />
                <Text size="xs" fw={300}>
                  Banco do Brasil
                </Text>
              </Group>
              <Text size="xs" fw={350}>
                $30000
              </Text>
            </Group>

            <Group mt={"md"} justify="space-between" align="center" w="100%">
              <Group gap="md" align="center">
                <Box
                  w={10}
                  h={10}
                  style={{
                    backgroundColor: "#85B39C",
                    borderRadius: 3,
                    flexShrink: 0,
                  }}
                />
                <Text size="xs" fw={300}>
                  Caixa
                </Text>
              </Group>
              <Text size="xs" fw={350}>
                $22000
              </Text>
            </Group>

            <Group mt={"md"} justify="space-between" align="center" w="100%">
              <Group gap="md" align="center">
                <Box
                  w={10}
                  h={10}
                  style={{
                    backgroundColor: "#D3C29B",
                    borderRadius: 3,
                    flexShrink: 0,
                  }}
                />
                <Text size="xs" fw={300}>
                  Rico
                </Text>
              </Group>

              <Text size="xs" fw={350}>
                $8000
              </Text>
            </Group>

            <Text mt={"md"} size="xs">
              Salary and freelance in everyday checking
            </Text>
          </Card>
        </SimpleGrid>
        <Group mt={30} justify="space-between" align="center">
          <Text c={"dimmed"} size="xs" mt="md">
            Your money, in perspective.
          </Text>
          <Text c={"dimmed"} size="xs" mt="md">
            Last updated today at 9:41 AM
          </Text>
        </Group>
      </Stack>
    </Page>
  );
};
export default IncomePage;
