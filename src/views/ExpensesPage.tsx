import {
  Stack,
  Title,
  Group,
  Text,
  Button,
  Card,
  SimpleGrid,
  Divider,
  Select,
} from "@mantine/core";
import { Page } from "../layout/Page";
import { CalendarDays, Plus } from "lucide-react";
import { IconHistory, IconInfoCircle, IconRepeat } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import {
  get_expected_fixed_expense,
  get_expected_month_expense,
  get_expected_variable_expense,
  get_fixed_expenses,
  get_expenses_by_category,
  get_variable_expenses,
} from "../services/expense/expenseService";
import { formatCurrency } from "../utils/formatCurrency";
import type {
  FixedExpensesResponse,
  ExpenseByCategoryResponse,
  VariableExpensesChartResponse,
} from "../types/expense/expenseType";
import FixedExpensesTable from "../components/Table/expense/FixedExpensesTable";

import { get_five_months_list } from "../services/transactions/transactionsService";
import ExpensesByCategoryTable from "../components/Table/expense/ExpensesByCategoryTable";
import BarVariableExpenseChart from "../components/Graphs/expense/BarVariableExpenseChart";
import { calculateAverageExpense, getExpenseMonths } from "../utils/expense";
import { getExpenseColor, getIncomeColor } from "../constants/categoryColors";

const ExpensesPage = () => {
  const [loading, setLoading] = useState(true);
  const [monthsList, setMonthsList] = useState<string[]>([]);
  const [monthExpenses, setMonthExpenses] = useState(0);
  const [fixedExpenses, setFixedExpenses] = useState(0);
  const [variableExpenses, setVariableExpenses] = useState(0);
  const [barExpensesData, setBarExpensesData] =
    useState<VariableExpensesChartResponse>();
  const [selectedPeriod, setSelectedPeriod] = useState<string | null>(() =>
    new Date().toLocaleString("en-US", { month: "long", year: "numeric" }),
  );
  const [fixedExpensesData, setFixedExpensesData] =
    useState<FixedExpensesResponse>();
  const [expensesData, setExpensesData] = useState<ExpenseByCategoryResponse>();

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      try {
        const [
          month,
          fixed,
          variable,
          fixedExpensesList,
          monthNames,
          expensesList,
          variableBarExpensesData,
        ] = await Promise.all([
          get_expected_month_expense(),
          get_expected_fixed_expense(),
          get_expected_variable_expense(),
          get_fixed_expenses(selectedPeriod),
          get_five_months_list(),
          get_expenses_by_category(),
          get_variable_expenses(),
        ]);
        setMonthExpenses(month.expected_month_expense);
        setFixedExpenses(fixed.expected_fixed_expense);
        setVariableExpenses(variable.expected_variable_expense);
        setFixedExpensesData(fixedExpensesList);
        setMonthsList(monthNames.last_five_months);
        setExpensesData(expensesList);
        setBarExpensesData(variableBarExpensesData);
      } catch (error) {
        console.error("Error fetching filter data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [selectedPeriod]);

  useEffect(() => {
    console.log("month", monthExpenses);
    console.log("fixed", fixedExpenses);
    console.log("variable", variableExpenses);
    console.log("fixedExpenses", fixedExpensesData);
    console.log("variableExpenses", expensesData);
  }, [monthExpenses, fixedExpenses, variableExpenses, expensesData]);

  const average = calculateAverageExpense(barExpensesData);

  const listMonths = getExpenseMonths(barExpensesData);

  return (
    <Page>
      <Stack gap="xl" maw={1100} mx="auto">
        <Group justify="space-between" align="center" w="100%">
          {/* Left side */}
          <Stack gap={4} align="flex-start">
            <Title order={1}>Expenses</Title>
            <Text>Know what's coming. Make room for what matters.</Text>
          </Stack>

          {/* Right side */}
          <Group gap="sm">
            <Button
              size="sm"
              bg={getExpenseColor()}
              leftSection={<Plus size={14} />}
            >
              Add recurring bill
            </Button>
          </Group>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 3 }}>
          <Card withBorder radius={"md"} padding="lg" bg={getExpenseColor()}>
            <Stack align="flex-start" gap={0}>
              <Text c={"white"} size="sm">
                Expected expense this month
              </Text>
              <Title c={"white"} order={2} mt="sm">
                {formatCurrency(monthExpenses)}
              </Title>
              <Text c={"white"} size="xs" mt="md">
                R$3,240 spent - R$700 still expected
              </Text>
            </Stack>
          </Card>

          <Card withBorder radius={"md"} padding="lg">
            <Stack align="flex-start" gap={0}>
              <Text c={"dimmed"} size="sm">
                Fixed recurring expenses
              </Text>
              <Title order={2} mt="sm">
                {formatCurrency(fixedExpenses)}
              </Title>
              <Text c={"dimmed"} size="xs" mt="md">
                4 monthly bills - R$130 left to pay
              </Text>
            </Stack>
          </Card>

          <Card withBorder radius={"md"} padding="lg">
            <Stack align="flex-start" gap={0}>
              <Text c={"dimmed"} size="sm">
                Estimated variable spending
              </Text>
              <Title order={2} mt="sm">
                {formatCurrency(variableExpenses)}
              </Title>
              <Text c={"dimmed"} size="xs" mt="md">
                5 categories - based on July-September records
              </Text>
            </Stack>
          </Card>
        </SimpleGrid>

        <SimpleGrid cols={12} spacing="lg">
          <Card
            withBorder
            radius="md"
            padding="lg"
            style={{ gridColumn: "span 7" }}
          >
            <Group justify="space-between" align="center" w="100%">
              {/* Left side */}
              <Stack gap={4} align="flex-start">
                <Title size={"lg"} order={2}>
                  Fixed recurring expenses
                </Title>
                <Text size="xs" c={"dimmed"}>
                  Your monthly commitments, all in one place.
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
              <FixedExpensesTable
                data={fixedExpensesData?.fixed_expenses ?? []}
              />
            </Stack>

            <Divider mt={"xs"} />
            <Group justify="space-between" align="center" w="100%">
              <Text mt={15} size="xs" c={"dimmed"} ta="left">
                {fixedExpensesData?.fixed_expenses?.length} expense records
              </Text>
              <Text fw={600} mt={15} size="xs" ta="left">
                Total spent{" "}
                {formatCurrency(
                  fixedExpensesData?.fixed_expenses?.reduce(
                    (total, income) => total + income.amount,
                    0,
                  ) ?? 0,
                )}
              </Text>
            </Group>
          </Card>
          <Card
            withBorder
            radius="md"
            padding="lg"
            style={{ gridColumn: "span 5" }}
          >
            <Stack gap={4} align="flex-start">
              <Title size={"lg"} order={2}>
                Variable spending
              </Title>
              <Text size="xs" c={"dimmed"}>
                Recent monthly totals, excluding recurring payments
              </Text>
            </Stack>

            {barExpensesData && (
              <BarVariableExpenseChart data={barExpensesData} />
            )}

            <Divider />

            <Stack mt={"xs"} gap={4} align="flex-start">
              <Title size={"sm"} order={2}>
                {formatCurrency(average)} average per full month
              </Title>
              <Text
                size="xs"
                c="dimmed"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Months: {listMonths.join(", ")}
              </Text>
            </Stack>
          </Card>
        </SimpleGrid>

        <Card withBorder radius={"md"} padding="lg">
          <Group justify="space-between" align="center" w="100%">
            {/* Left side */}
            <Stack gap={4} align="flex-start">
              <Title size={"lg"} order={2}>
                Expenses by category
              </Title>

              <Group gap={4} align="center" wrap="nowrap">
                <Text size="xs" c="dimmed">
                  A little less predictable. A lot easier to plan for.
                </Text>
              </Group>
            </Stack>

            {/* Right side */}
            <Group gap="sm">
              <IconHistory color="gray" size={14} />
              <Text size="xs" c={"dimmed"}>
                Last 5 complete months ➚
              </Text>
            </Group>
          </Group>

          {expensesData && <ExpensesByCategoryTable data={expensesData} />}

          <Divider />

          <Group
            mt={20}
            mb={20}
            gap={"sm"}
            align="left"
            w={"100%"}
            wrap="nowrap"
            bg={"#F6f7f3"}
            style={{ borderRadius: 10, padding: "8px 10px" }}
          >
            <IconInfoCircle />
            <Text size="xs" c={"dimmed"}>
              How we estimate: each category uses the average of your July,
              August and September transactions. Still expected = estimate minus
              spending so far. These are planning estimates, not bills; actual
              spending may vary
            </Text>
          </Group>
        </Card>
      </Stack>
    </Page>
  );
};
export default ExpensesPage;
