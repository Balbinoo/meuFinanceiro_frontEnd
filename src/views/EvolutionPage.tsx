import {
  Group,
  Stack,
  Title,
  Text,
  Card,
  FloatingIndicator,
  Tabs,
  SimpleGrid,
  Divider,
} from "@mantine/core";
import { Page } from "../layout/Page";
import IncomeExpenseLineChart from "../components/Graphs/evolution/IncomeExpenseLineChart";
import { useState, useEffect } from "react";
import classes from "./Demo.module.css";

import NetGrowthByAccountChart from "../components/Graphs/evolution/NetGrowthByAccountChart";
import AverageSpendingByCategoryTable from "../components/Table/evolution/AverageSpendingByCategoryTable";
import AverageNetGrowthByAccountTable from "../components/Table/evolution/AverageNetGrowthByAccountTable";
import type {
  AllExpensesByCategoryResponse,
  ExpenseCategoryData,
  AllIncomeExpenseResponse,
  NetGrowthData,
  CalculateAverageResponse,
  AverageByCategory,
  GrowthByAccount,
} from "../types/evolution/evolutionType";
import {
  get_all_expenses_by_category,
  get_all_income_expenses,
  get_all_Net_Growth,
  get_average_growth_by_account,
  get_average_spending_by_category,
  get_calculate_average,
} from "../services/evolution/evolutionService";
import ExpensesByCategoryChart from "../components/Graphs/evolution/ExpensesByCategoryChart";
import { formatCurrency } from "../utils/formatCurrency";
import {
  countMonthsFromDates,
  getMonthFromDate,
  showMonthYearNamesFromDate,
} from "../utils/date";

const EvolutionPage = () => {
  const [loading, setLoading] = useState(true);
  const [rootRef, setRootRef] = useState<HTMLDivElement | null>(null);
  const [selectedTransactionType, setSelectedTransactionType] = useState<
    "income" | "expense" | "both"
  >("both");
  const [controlsRefs, setControlsRefs] = useState<
    Record<string, HTMLButtonElement | null>
  >({});
  const setControlRef = (val: string) => (node: HTMLButtonElement) => {
    controlsRefs[val] = node;
    setControlsRefs(controlsRefs);
  };
  const [allIncomesExpenses, setAllIncomeExpenses] =
    useState<AllIncomeExpenseResponse>();
  const [allExpensesByCategory, setAllExpensesByCategory] =
    useState<ExpenseCategoryData[]>();
  const [allNetGrowth, setAllNetGrowth] = useState<NetGrowthData[]>();
  const [allAverages, setAllAverages] = useState<CalculateAverageResponse>();
  const [averageByCategory, setAverageByCategory] =
    useState<AverageByCategory[]>();
  const [averageNetGrowthByAccount, setAverageNetGrowthByAccount] =
    useState<GrowthByAccount[]>();

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      try {
        const [
          incomesExpenses,
          expensesByCategory,
          netGrowth,
          averages,
          averageSpendingCategory,
          averageGrowthAccount,
        ] = await Promise.all([
          get_all_income_expenses(selectedTransactionType),
          get_all_expenses_by_category(),
          get_all_Net_Growth(),
          get_calculate_average(),
          get_average_spending_by_category(),
          get_average_growth_by_account(),
        ]);
        setAllIncomeExpenses(incomesExpenses);
        setAllExpensesByCategory(expensesByCategory.expenses_by_category);
        setAllNetGrowth(netGrowth.net_growth);
        setAllAverages(averages);
        setAverageByCategory(
          averageSpendingCategory.average_spending_by_category,
        );
        setAverageNetGrowthByAccount(
          averageGrowthAccount.average_net_growth_by_account,
        );
      } catch (error) {
        console.error("Error fetching filter data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [selectedTransactionType]);

  useEffect(() => {
    console.log("All Incomes and Expenses:", allIncomesExpenses);
    console.log("All expenses by category:", allExpensesByCategory);
    console.log("all Net Growth:", allNetGrowth);
    console.log("all averages:", allAverages);
    console.log("all spending by category:", averageByCategory);
    console.log("average growth by account:", averageNetGrowthByAccount);
  }, [
    allIncomesExpenses,
    allExpensesByCategory,
    allNetGrowth,
    allAverages,
    averageByCategory,
    averageNetGrowthByAccount,
  ]);

  return (
    <Page>
      <Group justify="space-between" align="center" w="100%">
        <Stack gap={4} align="flex-start">
          <Title order={2}>Evolution</Title>
          <Text size="sm" c="dimmed" mt={4}>
            See how your income, spending, and bank balances change over time.
          </Text>
        </Stack>

        <Card withBorder radius="md" padding="xs">
          <Stack align="flex-start" gap={0}>
            <Title fw={600} c={"#184F40"} size={"xs"} order={2}>
              Full history
            </Title>
            {allIncomesExpenses?.expenses.length ? (
              <Text c={"dimmed"} size="xs">
                {showMonthYearNamesFromDate(allIncomesExpenses.expenses[0][0])}
                {" - "}
                {showMonthYearNamesFromDate(
                  allIncomesExpenses.expenses[
                    allIncomesExpenses.expenses.length - 1
                  ][0],
                )}
                {" - "}
                {countMonthsFromDates(
                  allIncomesExpenses!.expenses[0][0],
                  allIncomesExpenses!.expenses[
                    allIncomesExpenses!.expenses.length - 1
                  ][0],
                )}{" "}
                months
              </Text>
            ) : null}
          </Stack>
        </Card>
      </Group>
      <Card withBorder radius="md" padding="xs" mt={"md"}>
        <Group justify="space-between">
          <Stack align="flex-start" gap={"xs"} m={"md"}>
            <Title fw={600} c={"#184F40"} size={"md"} order={2}>
              Income & Expenses
            </Title>
            <Text c={"dimmed"} size="xs">
              Monthly cash flow across connected bank accounts
            </Text>
          </Stack>

          <Stack align="flex-end" gap={0} m={"md"}>
            <Tabs
              variant="none"
              value={selectedTransactionType}
              onChange={(value) => {
                if (
                  value === "income" ||
                  value === "expense" ||
                  value === "both"
                ) {
                  setSelectedTransactionType(value);
                }
              }}
            >
              <Tabs.List
                ref={setRootRef}
                style={{ position: "relative" }}
                mb="var(--mantine-spacing-md)"
              >
                <Tabs.Tab
                  size={"xs"}
                  value="both"
                  ref={setControlRef("both")}
                  className={classes.tab}
                >
                  Both
                </Tabs.Tab>
                <Tabs.Tab
                  value="income"
                  ref={setControlRef("income")}
                  className={classes.tab}
                >
                  Income only
                </Tabs.Tab>
                <Tabs.Tab
                  value="expense"
                  ref={setControlRef("expense")}
                  className={classes.tab}
                >
                  Expense only
                </Tabs.Tab>

                <FloatingIndicator
                  target={
                    selectedTransactionType
                      ? controlsRefs[selectedTransactionType]
                      : null
                  }
                  parent={rootRef}
                  className={classes.indicator}
                />
              </Tabs.List>
            </Tabs>
          </Stack>
        </Group>
        <Stack>
          {!loading && allIncomesExpenses && (
            <IncomeExpenseLineChart data={allIncomesExpenses} />
          )}
        </Stack>

        {allIncomesExpenses?.expenses.length ? (
          <Group
            m="lg"
            px="md"
            py="sm"
            justify="space-between"
            align="center"
            gap="sm"
            bg="#F6F7F3"
            style={{ borderRadius: "var(--mantine-radius-md)" }}
          >
            <Text size="xs" c="#184F40" fw={600}>
              Income exceeded expenses in all{" "}
              {countMonthsFromDates(
                allIncomesExpenses.expenses[0][0],
                allIncomesExpenses.expenses[
                  allIncomesExpenses.expenses.length - 1
                ][0],
              )}{" "}
              months shown
            </Text>

            <Text size="xs" c="dimmed">
              *{showMonthYearNamesFromDate(allIncomesExpenses.expenses[0][0])}
              {" through "}
              {showMonthYearNamesFromDate(
                allIncomesExpenses.expenses[
                  allIncomesExpenses.expenses.length - 1
                ][0],
              )}
            </Text>
          </Group>
        ) : null}
      </Card>
      <Group mt={"md"}>
        <Card
          withBorder
          radius="md"
          padding="lg"
          w="49%"
          style={{ gridColumn: "span 10" }}
        >
          <Stack align="flex-start" gap={"xs"}>
            <Title fw={600} c={"#184F40"} size={"md"} order={2}>
              Expenses Category
            </Title>
            {allIncomesExpenses?.expenses.length ? (
              <Text c={"dimmed"} size="xs">
                {showMonthYearNamesFromDate(allIncomesExpenses.expenses[0][0])}
                {" - "}
                {showMonthYearNamesFromDate(
                  allIncomesExpenses.expenses[
                    allIncomesExpenses.expenses.length - 1
                  ][0],
                )}
                {" - "}
                {countMonthsFromDates(
                  allIncomesExpenses!.expenses[0][0],
                  allIncomesExpenses!.expenses[
                    allIncomesExpenses!.expenses.length - 1
                  ][0],
                )}{" "}
                months
              </Text>
            ) : null}
          </Stack>
          <Stack mt={"md"}>
            {!loading && allExpensesByCategory && (
              <ExpensesByCategoryChart data={allExpensesByCategory} />
            )}
          </Stack>
        </Card>
        <Card
          withBorder
          radius="md"
          padding="lg"
          style={{ gridColumn: "span 10" }}
          w={"49%"}
        >
          <Stack align="flex-start" gap={"xs"}>
            <Title fw={600} c={"#184F40"} size={"md"} order={2}>
              Net growth by bank account
            </Title>
            {allIncomesExpenses?.expenses.length ? (
              <Text c={"dimmed"} size="xs">
                {showMonthYearNamesFromDate(allIncomesExpenses.expenses[0][0])}
                {" - "}
                {showMonthYearNamesFromDate(
                  allIncomesExpenses.expenses[
                    allIncomesExpenses.expenses.length - 1
                  ][0],
                )}
                {" - "}
                {countMonthsFromDates(
                  allIncomesExpenses!.expenses[0][0],
                  allIncomesExpenses!.expenses[
                    allIncomesExpenses!.expenses.length - 1
                  ][0],
                )}{" "}
                months
              </Text>
            ) : null}
          </Stack>
          <Stack mt={"md"}>
            {!loading && allNetGrowth && (
              <NetGrowthByAccountChart data={allNetGrowth} />
            )}
          </Stack>
        </Card>
      </Group>

      <Group
        mt={"md"}
        mb={"md"}
        justify="space-between"
        align="center"
        w="100%"
      >
        <Stack gap={4} align="flex-start">
          <Title order={2}>What the numbers say</Title>
          <Text size="sm" c="dimmed" mt={4}>
            Monthly averages across all{" "}
            {countMonthsFromDates(
              allIncomesExpenses!.expenses[0][0],
              allIncomesExpenses!.expenses[
                allIncomesExpenses!.expenses.length - 1
              ][0],
            )}{" "}
            months shown.
          </Text>
        </Stack>
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 4 }}>
        <Card
          withBorder
          radius="md"
          padding="lg"
          style={{
            background:
              "linear-gradient(135deg, var(--mantine-color-red-light) 0%, var(--mantine-color-body) 70%)",
            borderLeft: "4px solid var(--mantine-color-red-6)",
          }}
        >
          <Stack align="flex-start" gap={0}>
            <Text c="red" size="xs" fw={700} tt="uppercase" lts="0.08em">
              Avg. monthly expenses
            </Text>
            <Title order={2} size="1.5rem" fw={800} mt="xs" c="red.7">
              {formatCurrency(allAverages?.average_monthly_expenses ?? 0)}
            </Title>
            <Text c="dimmed" size="sm" mt="xs">
              Total spending
            </Text>
          </Stack>
        </Card>

        <Card
          withBorder
          radius="md"
          padding="lg"
          style={{
            background:
              "linear-gradient(135deg, var(--mantine-color-blue-light) 0%, var(--mantine-color-body) 70%)",
            borderLeft: "4px solid var(--mantine-color-blue-6)",
          }}
        >
          <Stack align="flex-start" gap={0}>
            <Text c="blue" size="xs" fw={700} tt="uppercase" lts="0.08em">
              Avg. monthly income
            </Text>
            <Title order={2} size="1.5rem" fw={800} mt="xs" c="blue.7">
              {formatCurrency(allAverages?.average_monthly_income ?? 0)}
            </Title>
            <Text c="dimmed" size="sm" mt="xs">
              Total bank-account income
            </Text>
          </Stack>
        </Card>

        <Card
          withBorder
          radius="md"
          padding="lg"
          style={{
            background:
              "linear-gradient(135deg, var(--mantine-color-violet-light) 0%, var(--mantine-color-body) 70%)",
            borderLeft: "4px solid var(--mantine-color-violet-6)",
          }}
        >
          <Stack align="flex-start" gap={0}>
            <Text c="violet" size="xs" fw={700} tt="uppercase" lts="0.08em">
              Avg. Monthly Savings
            </Text>
            <Title order={2} size="1.5rem" fw={800} mt="xs" c="violet.7">
              {formatCurrency(allAverages?.average_monthly_savings ?? 0)}
            </Title>
            <Text c="dimmed" size="sm" mt="xs">
              Avg. difference between revenues and expenses
            </Text>
          </Stack>
        </Card>

        <Card
          withBorder
          radius="md"
          padding="lg"
          style={{
            background:
              "linear-gradient(135deg, var(--mantine-color-green-light) 0%, var(--mantine-color-body) 70%)",
            borderLeft: "4px solid var(--mantine-color-green-6)",
          }}
        >
          <Stack gap={0}>
            <Text c="green" size="xs" fw={700} tt="uppercase" lts="0.08em">
              Saving rate
            </Text>
            <Title order={2} size="2rem" fw={800} mt="xs" c="green.7">
              {formatCurrency(allAverages?.saving_rate ?? 0)} %
            </Title>
            <Text c="dimmed" size="sm" mt="xs">
              Revenue that was not consumed by expenses
            </Text>
          </Stack>
        </Card>
      </SimpleGrid>

      <SimpleGrid mt={"md"} cols={{ base: 1, sm: 2 }}>
        <Card withBorder radius={"md"} padding="lg">
          <Stack align="flex-start" gap={"xs"}>
            <Title size={"md"} fw={600} order={2}>
              Average spending by category
            </Title>
            <Text c={"dimmed"} size="xs">
              Per month
            </Text>
          </Stack>
          <Divider mt={"xs"} mb={"xs"} />
          <AverageSpendingByCategoryTable data={averageByCategory ?? []} />
          <Divider mt={"xs"} mb={"xs"} />
        </Card>
        <SimpleGrid cols={{ base: 2, sm: 1 }}>
          <Card withBorder radius={"md"} padding="lg">
            <Stack align="flex-start" gap={"xs"}>
              <Title size={"md"} fw={600} order={2}>
                Average net growth by account
              </Title>
              <Text c={"dimmed"} size="xs">
                Monthly balance change
              </Text>
            </Stack>
            <Divider mt={"xs"} mb={"xs"} />
            <AverageNetGrowthByAccountTable
              data={averageNetGrowthByAccount ?? []}
            />
            <Divider mt={"xs"} mb={"xs"} />
          </Card>
          <Stack
            bg={"#E8F3EC"}
            gap={"xs"}
            p="lg"
            style={{
              textAlign: "left",
              border: "1px solid #B8D7C5",
              borderRadius: "var(--mantine-radius-md)",
            }}
          >
            <Title c={"#174A3D"} size={"md"} fw={600} order={2}>
              {formatCurrency(
                (allAverages?.average_monthly_income ?? 0) -
                  (allAverages?.average_monthly_expenses ?? 0),
              )}{" "}
              average monthly surplus
            </Title>
            <Text c={"dimmed"} size="xs">
              On average, bank-account income was{" "}
              {formatCurrency(
                (allAverages?.average_monthly_income ?? 0) -
                  (allAverages?.average_monthly_expenses ?? 0),
              )}{" "}
              higher than expenses.
            </Text>
          </Stack>
        </SimpleGrid>
      </SimpleGrid>

      <Card withBorder radius={"md"} padding="lg" mt={"md"} bg={"#174A3D"}>
        <Stack gap={0}>
          <Stack align="flex-start" mb={"xs"} gap={0}>
            <Title c={"white"} size={"md"} fw={600} order={2}>
              How much would you need to live on?
            </Title>
            <Text c={"white"} size="xs">
              Based on{" "}
              {formatCurrency(allAverages?.average_monthly_expenses ?? 0)}
              /month in spending from{" "}
              {showMonthYearNamesFromDate(allIncomesExpenses!.expenses[0][0])}
              {" to "}
              {showMonthYearNamesFromDate(
                allIncomesExpenses!.expenses[
                  allIncomesExpenses!.expenses.length - 1
                ][0],
              )}
              , these months shown.
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, sm: 3 }}>
            <Card
              bg={"#215648"}
              withBorder
              radius={"md"}
              style={{ justifyContent: "flex-start", textAlign: "left" }}
            >
              <Text c={"white"} size="xs">
                3 months
              </Text>
              <Title c={"white"} size={"md"} fw={600} order={2}>
                {formatCurrency(
                  (allAverages?.average_monthly_expenses ?? 0) * 3,
                )}
              </Title>
            </Card>
            <Card
              bg={"#215648"}
              withBorder
              radius={"md"}
              style={{ justifyContent: "flex-start", textAlign: "left" }}
            >
              <Text c={"white"} size="xs">
                6 months
              </Text>
              <Title c={"white"} size={"md"} fw={600} order={2}>
                {formatCurrency(
                  (allAverages?.average_monthly_expenses ?? 0) * 6,
                )}
              </Title>
            </Card>
            <Card
              style={{ justifyContent: "flex-start", textAlign: "left" }}
              bg={"#215648"}
              withBorder
              radius={"md"}
            >
              <Text c={"white"} size="xs">
                9 months
              </Text>
              <Title c={"white"} size={"md"} fw={600} order={2}>
                {formatCurrency(
                  (allAverages?.average_monthly_expenses ?? 0) * 9,
                )}
              </Title>
            </Card>
          </SimpleGrid>
          <Stack align="flex-start">
            <Text mt={"xs"} size="xs" c={"white"}>
              Estimates reflect past spending, not future price changes or
              unexpected costs.
            </Text>
          </Stack>
        </Stack>
      </Card>
    </Page>
  );
};
export default EvolutionPage;
