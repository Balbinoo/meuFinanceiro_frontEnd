import { CalendarDays, Plus } from "lucide-react";
import { Page } from "../layout/Page";
import {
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
import InvestmentTableChart from "../components/Table/income/InvestmentTableChart";
import { useEffect, useState } from "react";

import {
  get_expected_fixed_income,
  get_expected_month_income,
  get_expected_variable_income,
  get_income_list,
  get_income_total_fixed_variable,
  get_investment_types,
  get_investments_list,
  get_investments_list_by_account,
  get_investments_list_by_type,
  get_total_invested,
} from "../services/income/incomeService";
import { formatCurrency } from "../utils/formatCurrency";
import {
  get_accounts_list,
  get_five_months_list,
} from "../services/transactions/transactionsService";
import type {
  byAccount,
  byType,
  incomes,
  IncomeTotalFixedVariableResponse,
  investments,
} from "../types/income/incomeType";
import IncomeLedgerTable from "../components/Table/income/IncomeLedgerTable";
import { IconBuildingBank } from "@tabler/icons-react";
import { sumTotalInvested } from "../utils/investments";
import { getIncomeColor } from "../constants/categoryColors";

const IncomePage = () => {
  const [loading, setLoading] = useState(true);
  const [totalFixedVariable, setTotalFixedVariable] =
    useState<IncomeTotalFixedVariableResponse>();
  const [monthsList, setMonthsList] = useState<string[]>([]);
  const [accountsList, setAccountsList] = useState<string[]>([]);
  const [typesList, setTypesList] = useState<string[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [investmentByAccount, setInvestmentByAccount] = useState<byAccount[]>(
    [],
  );
  const [investmentByType, setInvestmentByType] = useState<byType[]>([]);
  const [monthIncome, setMonthIncome] = useState(0);
  const [totalInvested, setTotalInvested] = useState(0);
  const [fixedIncome, setFixedIncome] = useState(0);
  const [variableIncome, setVariableIncome] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState<string | null>(() =>
    new Date().toLocaleString("en-US", { month: "long", year: "numeric" }),
  );
  const [incomeList, setIncomeList] = useState<incomes[]>();
  const [investmentsList, setInvestmentsList] = useState<investments[]>();

  useEffect(() => {
    async function fetchDate() {
      setLoading(true);

      try {
        const [
          invested,
          accounts,
          types,
          month,
          fixed,
          variable,
          monthsNames,
          incomeDataList,
          investmentsDataList,
          investByAccount,
          investByType,
          incomeTotalFixedVariable,
        ] = await Promise.all([
          get_total_invested(),
          get_accounts_list(),
          get_investment_types(),
          get_expected_month_income(),
          get_expected_fixed_income(),
          get_expected_variable_income(),
          get_five_months_list(),
          get_income_list(selectedPeriod),
          get_investments_list(selectedAccount, selectedType),
          get_investments_list_by_account(),
          get_investments_list_by_type(),
          get_income_total_fixed_variable(),
        ]);
        setTotalInvested(invested.total_invested);
        setAccountsList(accounts.accounts_list);
        setTypesList(types.investment_type_list);
        setMonthIncome(month.expected_month_income);
        setFixedIncome(fixed.expected_fixed_income);
        setVariableIncome(variable.expected_variable_income);
        setMonthsList(monthsNames.last_five_months);
        setIncomeList(incomeDataList.income_list);
        setInvestmentsList(investmentsDataList.investments_list);
        setInvestmentByAccount(investByAccount.investments_list_by_account);
        setInvestmentByType(investByType.investments_list_by_type);
        setTotalFixedVariable(incomeTotalFixedVariable);
      } catch (error) {
        console.error("Error fetching filter data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDate();
  }, [selectedPeriod, selectedAccount, selectedType]);
  const totalByType = investmentByType.reduce(
    (sum, item) => sum + Number(item.invested),
    0,
  );

  const investmentTypeColors: Record<string, string> = {
    "Variable Income": "#20765B",
    Funds: "#85B39C",
    "Fixed Income": "#D3C29B",
    Other: "#D8ECE1",
  };

  const investmentsType = (
    <>
      <Progress.Root mt="md" radius="lg" size="md" w="100%">
        {investmentByType.map((item) => (
          <Progress.Section
            key={item.type}
            value={
              totalByType > 0 ? (Number(item.invested) / totalByType) * 100 : 0
            }
            color={investmentTypeColors[item.type] ?? "#A0A0A0"}
          />
        ))}
      </Progress.Root>

      {investmentByType.map((total) => (
        <Group key={total.type} justify="space-between" align="center" w="100%">
          <Group gap="md" align="center">
            <Box
              w={10}
              h={10}
              style={{
                backgroundColor: investmentTypeColors[total.type] ?? "#A0A0A0",
                borderRadius: 3,
                flexShrink: 0,
              }}
            />

            <Text size="xs" fw={300}>
              {total.type}
            </Text>
          </Group>

          <Text size="xs" fw={350}>
            {formatCurrency(Number(total.invested))}
          </Text>
        </Group>
      ))}
    </>
  );
  const accountColors = ["#20765B", "#85B39C", "#D3C29B", "#D8ECE1", "#A0A0A0"];

  const totalByAccount = investmentByAccount.reduce(
    (sum, item) => sum + Number(item.invested),
    0,
  );

  const investmentsAccount = (
    <>
      <Progress.Root mt="md" radius="lg" size="md" w="100%">
        {investmentByAccount.map((item, index) => (
          <Progress.Section
            key={item.account_name}
            value={
              totalByAccount > 0
                ? (Number(item.invested) / totalByAccount) * 100
                : 0
            }
            color={accountColors[index % accountColors.length]}
          />
        ))}
      </Progress.Root>

      {investmentByAccount.map((total, index) => (
        <Group
          key={total.account_name}
          justify="space-between"
          align="center"
          w="100%"
        >
          <Group gap="md" align="center">
            <Box
              w={10}
              h={10}
              style={{
                backgroundColor: accountColors[index % accountColors.length],
                borderRadius: 3,
                flexShrink: 0,
              }}
            />

            <Text size="xs" fw={300}>
              {total.account_name}
            </Text>
          </Group>

          <Text size="xs" fw={350}>
            {formatCurrency(Number(total.invested))}
          </Text>
        </Group>
      ))}
    </>
  );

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
          <Card withBorder radius={"md"} padding="lg" bg={getIncomeColor()}>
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
            bg={getIncomeColor()}
          >
            <Stack align="flex-start" gap={"md"}>
              <Text size="md" c={"white"}>
                Total Income
              </Text>
              <Title c={"white"} order={2}>
                {formatCurrency(totalFixedVariable?.total ?? 0)}
              </Title>
            </Stack>
            <Progress.Root mt={"md"} radius="lg" size="md" w="100%">
              <Progress.Section
                value={
                  totalFixedVariable?.total
                    ? ((totalFixedVariable.fixed ?? 0) /
                        totalFixedVariable.total) *
                      100
                    : 0
                }
                color="#D8ECE1"
              />

              <Progress.Section
                value={
                  totalFixedVariable?.total
                    ? ((totalFixedVariable.variable ?? 0) /
                        totalFixedVariable.total) *
                      100
                    : 0
                }
                color="#D3C29B"
              />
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
              <Text c={"white"}>
                {formatCurrency(totalFixedVariable?.fixed || 0)}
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
                <Text c={"white"}> Variable </Text>
              </Group>

              <Text c={"white"}>
                {formatCurrency(totalFixedVariable?.variable || 0)}
              </Text>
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
            </Group>

            <Stack mt={10} gap="sm">
              <Group gap="xs" justify="flex-start">
                <Select
                  w={180}
                  c="green"
                  leftSection={<IconBuildingBank size={16} color="#20765B" />}
                  placeholder={"Accounts"}
                  data={accountsList}
                  value={selectedAccount}
                  onChange={(value) => {
                    setSelectedAccount(value);
                  }}
                  styles={{
                    input: {
                      color: "#20765B",
                      borderColor: "green",
                    },
                    section: {
                      color: "#20765B",
                    },
                  }}
                  clearable
                  nothingFoundMessage="No accounts found"
                />
                <Select
                  c="green"
                  w={180}
                  leftSection={<IconBuildingBank size={16} color="#20765B" />}
                  placeholder={"types"}
                  data={typesList}
                  value={selectedType}
                  onChange={(value) => {
                    setSelectedType(value);
                  }}
                  styles={{
                    input: {
                      color: "#20765B",
                      borderColor: "green",
                    },
                    section: {
                      color: "#20765B",
                    },
                  }}
                  clearable
                  nothingFoundMessage="No types found"
                />
              </Group>
              <InvestmentTableChart data={investmentsList ?? []} />
            </Stack>

            <Divider mt={"xs"} />
            <Group justify="space-between" align="center" w="100%">
              <Text mt={15} size="xs" c={"dimmed"} ta="left">
                {investmentsList?.length} holdings - {accountsList.length}{" "}
                accounts
              </Text>
              <Text fw={600} mt={15} size="xs" ta="left" c={"#20765B"}>
                Total invested{" "}
                {formatCurrency(sumTotalInvested(investmentsList ?? []))}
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
              <Title order={2}>{formatCurrency(totalInvested)}</Title>
            </Stack>
            <Divider mt={"md"} mb={"md"} />

            <Stack gap="sm">
              <Title fw={600} order={5} ta={"left"}>
                By investment type
              </Title>

              {investmentsType}
            </Stack>
            <Divider mt={"md"} mb={"md"} />

            <Stack gap="sm">
              <Title fw={600} order={5} ta={"left"}>
                By investment account
              </Title>

              {investmentsAccount}
            </Stack>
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
