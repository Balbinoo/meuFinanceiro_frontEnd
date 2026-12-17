import React from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexAxisChartSeries, ApexOptions } from "apexcharts";
import type { AllIncomeExpenseResponse } from "../../../types/evolution/evolutionType";
import { formatCurrency } from "../../../utils/formatCurrency";
import {
  getExpenseColor,
  getIncomeColor,
} from "../../../constants/categoryColors";

interface IncomeExpenseLineChartProps {
  data: AllIncomeExpenseResponse;
}

const convertToTimestamp = (items: [string, number][]): [number, number][] =>
  items.map(([date, amount]) => [
    new Date(`${date}T00:00:00`).getTime(),
    amount,
  ]);

const IncomeExpenseLineChart = ({ data }: IncomeExpenseLineChartProps) => {
  const series: ApexAxisChartSeries = [
    {
      name: "Income",
      data: convertToTimestamp(data.income),
      color: "#49c183",
    },
    {
      name: "Expenses",
      data: convertToTimestamp(data.expenses),
      color: "#bd4444",
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "area",
      height: 350,
      zoom: {
        type: "x",
        enabled: true,
        autoScaleYaxis: true,
      },
      toolbar: {
        autoSelected: "zoom",
      },
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      position: "top",
      horizontalAlign: "left",
    },
    markers: {
      size: 3,
    },
    xaxis: {
      type: "datetime",
    },
    yaxis: {
      labels: {
        formatter: (value) => formatCurrency(value || 0),
      },
    },
    tooltip: {
      shared: true,
      y: {
        formatter: (value) => formatCurrency(value || 0),
      },
    },
  };

  return (
    <ReactApexChart
      options={options}
      series={series}
      type="area"
      height={350}
    />
  );
};

export default IncomeExpenseLineChart;
