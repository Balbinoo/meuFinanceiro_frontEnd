import React from "react";
import type { ApexOptions } from "apexcharts";
import ReactApexChart from "react-apexcharts";
import type { VariableExpensesChartResponse } from "../../../types/expense/expenseType";
import { formatCurrency } from "../../../utils/formatCurrency";
import { getExpenseColor } from "../../../constants/categoryColors";

interface variableExpensesProps {
  data: VariableExpensesChartResponse;
}

const BarVariableExpenseChart = ({ data }: variableExpensesProps) => {
  const series = [
    {
      name: "Variable expenses",
      data: data.months.map((item) => item.total),
    },
  ];

  const options: ApexOptions = {
    colors: [getExpenseColor()],
    chart: {
      height: 350,
      type: "bar",
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        distributed: false,
        borderRadius: 8,
        dataLabels: {
          position: "top", // top, center, bottom
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (value: number) => formatCurrency(value),

      offsetY: -20,
      style: {
        fontSize: "12px",
        colors: ["#304758"],
      },
    },

    xaxis: {
      categories: data.months.map((item) => `${item.month} ${item.year}`),
      position: "bottom",
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },

      tooltip: {
        enabled: false,
      },
    },
    yaxis: {
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        show: true,
        formatter: (value: number) => formatCurrency(value),
      },
    },
  };

  return (
    <div>
      <ReactApexChart
        options={options}
        series={series}
        type="bar"
        width="100%"
        height="180%"
      />
    </div>
  );
};

export default BarVariableExpenseChart;
