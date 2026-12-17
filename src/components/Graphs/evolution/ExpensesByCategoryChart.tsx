import ReactApexChart from "react-apexcharts";
import type { ApexAxisChartSeries, ApexOptions } from "apexcharts";
import type { ExpenseCategoryData } from "../../../types/evolution/evolutionType";
import { formatCurrency } from "../../../utils/formatCurrency";
import { categoryColors } from "../../../constants/categoryColors";

interface ExpensesByCategoryChartProps {
  data: ExpenseCategoryData[];
}

const createSeries = (data: ExpenseCategoryData[]): ApexAxisChartSeries =>
  data.map((item) => ({
    name: item.category,
    data: item.data.map(([date, amount]) => [
      new Date(`${date}T00:00:00`).getTime(),
      amount,
    ]),
  }));

const ExpensesByCategoryChart = ({ data }: ExpensesByCategoryChartProps) => {
  const series = createSeries(data);

  const options: ApexOptions = {
    chart: {
      height: 350,
      type: "line",
      zoom: {
        enabled: true,
      },
      toolbar: {
        show: false,
        autoSelected: "zoom",
      },
    },
    colors: series.map((item) => categoryColors[item.name!] ?? "#999999"),
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    markers: {
      size: 3,
    },
    xaxis: {
      type: "datetime",
      labels: {
        datetimeFormatter: {
          year: "yyyy",
          month: "MMM yyyy",
          day: "dd MMM",
        },
      },
    },
    yaxis: {
      labels: {
        formatter: (value) => formatCurrency(value || 0),
      },
    },
    tooltip: {
      shared: true,
      x: {
        format: "dd MMM yyyy",
      },
      y: {
        formatter: (value) => formatCurrency(value || 0),
      },
    },
    legend: {
      position: "top",
      horizontalAlign: "left",
    },
    noData: {
      text: "No expense data available",
    },
  };

  return (
    <ReactApexChart
      options={options}
      series={series}
      type="line"
      height={350}
    />
  );
};

export default ExpensesByCategoryChart;
