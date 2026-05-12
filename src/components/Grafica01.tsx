import React from "react";
import ReactECharts from "echarts-for-react";

const Grafica01: React.FC = () => {
  const options = {
    title: {
      text: "Pasajeros y Operaciones Marzo 2025",
      left: "center"
    },
    tooltip: {
      trigger: "axis"
    },
    legend: {
      data: ["Pasajeros", "Operaciones"],
      top: 30
    },
    xAxis: {
      type: "category",
      data: ["Aviación Comercial", "Aviación General", "Carga"]
    },
    yAxis: [
      {
        type: "value",
        name: "Pasajeros",
        position: "left"
      },
      {
        type: "value",
        name: "Operaciones",
        position: "right"
      }
    ],
    series: [
      {
        name: "Pasajeros",
        type: "bar",
        data: [143359, 12026, 0],
        itemStyle: {
          color: "#ffe600"
        },
        yAxisIndex: 0
      },
      {
        name: "Operaciones",
        type: "bar",
        data: [916, 6634, 281],
        itemStyle: {
          color: "#3398DB"
        },
        yAxisIndex: 1
      }
    ]
  };

  return <ReactECharts option={options} style={{ height: 400 }} />;
};

export default Grafica01;