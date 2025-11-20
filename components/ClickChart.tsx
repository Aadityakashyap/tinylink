"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

type ClickPoint = { date: string; count: number };

const ClickChart = ({ clicks }: { clicks: ClickPoint[] }) => {
  const data = {
    labels: clicks.map((c) => new Date(c.date).toLocaleDateString()),
    datasets: [
      {
        label: "Clicks",
        data: clicks.map((c) => c.count),
        borderColor: "rgb(99, 102, 241)",
        backgroundColor: "rgba(99, 102, 241, 0.2)",
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#374151" } },
      title: { display: true, text: "Click History", color: "#374151" },
    },
    scales: {
      x: { ticks: { color: "#6B7280" } },
      y: { ticks: { color: "#6B7280" } },
    },
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-4 max-w-[260px] sm:max-w-full">
      <Line data={data} options={options} />
    </div>
  );
};

export default ClickChart;
