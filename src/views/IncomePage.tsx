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
import TableChart6 from "../components/Table/TableChart6";
import TableChart9 from "../components/Table/TableChart9";

const IncomePage = () => {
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
            <Button
              variant="default"
              size="sm"
              leftSection={<CalendarDays size={14} />}
            >
              October 2026
            </Button>

            <Button size="sm" bg="#20765B" leftSection={<Plus size={14} />}>
              Add income
            </Button>
          </Group>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 3 }}>
          <Card withBorder radius={"md"} padding="lg" bg={"#184F40"}>
            <Stack align="flex-start" gap={0}>
              <Text c={"white"} size="sm">
                expected income this month
              </Text>
              <Title c={"white"} order={2} mt="sm">
                R$ 6,800.00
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
                R$ 6000.00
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
                R$ 800
              </Title>
              <Text c={"dimmed"} size="xs" mt="md">
                income from different sources
              </Text>
            </Stack>
          </Card>
        </SimpleGrid>

        <Group justify="space-between" align="center" w={"100%"}>
          <Stack gap={4} align="flex-start">
            <Title order={2}>Income Records</Title>
            <Text>
              Money received, organized by origin category and account.
            </Text>
          </Stack>
          <Badge c={"#20765B"} bg={"#EAF3ED"} size="md" radius={"xs"}>
            Oct 1–23, 2026
          </Badge>
        </Group>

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
                <Title size={"md"} order={1}>
                  Income Ledger
                </Title>
                <Text size="xs" c={"dimmed"}>
                  One row per income record.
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
                <Select size="xs" w={120} placeholder="All categories" />
                <Select size="xs" w={135} placeholder="Fixed and variable" />
              </Group>
              <TableChart6 />
            </Stack>

            <Divider mt={"xs"} />
            <Group justify="space-between" align="center" w="100%">
              <Text mt={15} size="xs" c={"dimmed"} ta="left">
                2 income records
              </Text>
              <Text fw={600} mt={15} size="xs" ta="left" c={"#20765B"}>
                Total received +$6,800.00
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

        <Group justify="space-between" align="center" w={"100%"}>
          <Stack gap={4} align="flex-start">
            <Title order={2}>Investments</Title>
            <Text>
              Holdings by name, investment type and account, separate from money
              received.
            </Text>
          </Stack>
          <Badge c={"#20765B"} bg={"#EAF3ED"} size="md" radius={"xs"}>
            Oct 1–23, 2026
          </Badge>
        </Group>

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
                <Title size={"md"} order={1}>
                  Holdings
                </Title>
                <Text size="xs" c={"dimmed"}>
                  Illustrative holdings detail for the three brokerage accounts.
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
