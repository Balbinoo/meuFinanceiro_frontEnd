import React from "react";
import ReactApexChart from "react-apexcharts";

const NetGrowthByAccountChart = () => {
  const [state] = React.useState({
    series: [
      {
        name: "Banco do Brasil",
        data: [210, 380, 340, 520, 480, 610, 700, 880, 820, 1040, 1180, 1520],
      },
      {
        name: "Caixa",
        data: [180, 220, 260, 240, 300, 320, 350, 330, 380, 410, 390, 450],
      },
      {
        name: "Nubank",
        data: [
          1200, 1200, 1200, 1250, 1250, 1250, 1300, 1300, 1300, 1350, 1350,
          1350,
        ],
      },
    ],
    options: {
      chart: {
        height: 350,
        type: "line" as const,
        zoom: {
          enabled: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "straight" as const,
      },

      xaxis: {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
      },
    },
  });

  return React.createElement(
    "div",
    null,
    React.createElement(
      "div",
      { id: "chart" },
      React.createElement(ReactApexChart, {
        options: state.options,
        series: state.series,
        type: "line",
        height: 350,
      }),
    ),
  );
};

export default NetGrowthByAccountChart;
