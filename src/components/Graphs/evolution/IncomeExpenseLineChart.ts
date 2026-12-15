import React from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexAxisChartSeries, ApexOptions } from "apexcharts";

const incomeExpenseData: {
  income: [number, number][];
  expenses: [number, number][];
} = {
  income: [],
  expenses: [],
};

let timestamp = new Date("2025-01-15T00:00:00").getTime();

for (let i = 0; i < 120; i++) {
  const income = Math.round(
    8500 + i * 18 + Math.sin(i / 7) * 650 + (i % 30 === 0 ? 1800 : 0),
  );
  const expenses = Math.round(
    6200 + i * 10 + Math.cos(i / 9) * 480 + (i % 18 === 0 ? 900 : 0),
  );

  incomeExpenseData.income.push([timestamp, income]);
  incomeExpenseData.expenses.push([timestamp, expenses]);
  timestamp += 86400000;
}

const IncomeExpenseLineChart = () => {
  const series: ApexAxisChartSeries = [
    {
      name: "Receitas",
      data: incomeExpenseData.income,
    },
    {
      name: "Despesas",
      data: incomeExpenseData.expenses,
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "area",
      stacked: false,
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
    markers: {
      size: 0,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        inverseColors: false,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90, 100],
      },
    },
    yaxis: {
      labels: {
        formatter: (val: number) => "$" + (val / 1000000).toFixed(0),
      },
      title: {
        text: "Price",
      },
    },
    xaxis: {
      type: "datetime",
    },
    tooltip: {
      shared: false,
      y: {
        formatter: (val: number) => "$" + (val / 1000000).toFixed(0),
      },
    },
  };

  return React.createElement(
    "div",
    null,
    React.createElement(
      "div",
      { id: "chart" },
      React.createElement(ReactApexChart, {
        options,
        series,
        type: "area",
        height: 350,
      }),
    ),
  );
};

export default IncomeExpenseLineChart;
