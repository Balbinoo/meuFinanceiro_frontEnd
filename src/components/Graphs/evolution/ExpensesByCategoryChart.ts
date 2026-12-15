import React from "react";
import ReactApexChart from "react-apexcharts";

const ExpensesByCategoryChart = () => {
  const [state] = React.useState({
    series: [
      {
        name: "Food",
        data: [210, 380, 340, 520, 480, 610, 700, 880, 820, 1040, 1180, 1520],
      },
      {
        name: "Transport",
        data: [180, 220, 260, 240, 300, 320, 350, 330, 380, 410, 390, 450],
      },
      {
        name: "Housing",
        data: [
          1200, 1200, 1200, 1250, 1250, 1250, 1300, 1300, 1300, 1350, 1350,
          1350,
        ],
      },
      {
        name: "Health",
        data: [150, 180, 140, 220, 190, 260, 210, 280, 240, 300, 260, 320],
      },
      {
        name: "Education",
        data: [400, 420, 400, 450, 480, 500, 520, 500, 550, 580, 600, 620],
      },
      {
        name: "Entertainment",
        data: [300, 280, 350, 320, 400, 380, 450, 420, 480, 460, 520, 550],
      },
      {
        name: "Shopping",
        data: [250, 320, 280, 360, 410, 390, 470, 430, 500, 540, 510, 600],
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

export default ExpensesByCategoryChart;
