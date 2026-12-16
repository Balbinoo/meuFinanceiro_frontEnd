import React from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexAxisChartSeries, ApexOptions } from "apexcharts";
import type { NetGrowthData } from "../../../types/evolution/evolutionType";
import { formatCurrency } from "../../../utils/formatCurrency";

interface NetGrowthByAccountChartProps {
  data: NetGrowthData[];
}

const buildSeries = (data: NetGrowthData[]): ApexAxisChartSeries =>
  data.map((account) => ({
    name: account.account_name,
    data: account.data.map(([date, balance]) => [
      new Date(`${date}T00:00:00`).getTime(),
      balance,
    ]),
  }));

const NetGrowthByAccountChart = ({ data }: NetGrowthByAccountChartProps) => {
  const series = buildSeries(data);

  const options: ApexOptions = {
    chart: {
      height: 350,
      type: "line",
      zoom: {
        enabled: false,
        type: "x",
      },
      toolbar: {
        show: false,
        autoSelected: "zoom",
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "straight",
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
      text: "No account history available",
    },
  };

  return (
    <div id="chart">
      <ReactApexChart
        options={options}
        series={series}
        type="line"
        height={350}
      />
    </div>
  );
};

export default NetGrowthByAccountChart;
