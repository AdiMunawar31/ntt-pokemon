export function getTypeChartOptions(
  categories,
  onBarClick
) {
  return {
    chart: {
      type: "bar",
      toolbar: { show: false },
      background: "transparent",
      events: {
        dataPointSelection: (_event, _chartContext, config) => {
          onBarClick(config.dataPointIndex);
        },
      },
    },
    xaxis: {
      categories,
      labels: { rotate: -45, style: { colors: "#fff" } },
    },
    plotOptions: {
      bar: {
        borderRadius: 8,
        distributed: true,
        columnWidth: "55%",
      },
    },
    theme: { mode: "dark" },
    tooltip: { theme: "dark" },
    colors: [
      "#60a5fa",
      "#E02F6A",
      "#7AC74C",
      "#418585",
      "#E2BF65",
      "#96D9D6",
      "#FB89EB",
      "#A6B91A",
      "#B7B7CE",
      "#FF9D54",
      "#3792DC",
    ],
    dataLabels: {
      enabled: true,
      style: { colors: ["#fff"], fontSize: "12px", fontWeight: "bold" },
    },
    grid: {
      borderColor: "rgba(255,255,255,0.1)",
      padding: {
        top: 8,
        right: 8,
        bottom: 8,
        left: 8,
      },
    },
  };
}
