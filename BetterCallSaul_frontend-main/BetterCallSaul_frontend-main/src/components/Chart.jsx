
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const ExpertiseDoughnutChart = ( {expertise} ) => {
  // Calculate equal percentage for all items
  const percentage = 100 / expertise.length;

  const data = expertise.map((label) => ({
    label,
    percentage,
  }));
  
  
  const predefinedColors = [
    "#FF5733", "#33FF57", "#3357FF", "#FF33A8", "#FFD700", "#800080", "#00FFFF", "#FF4500",
  ];
  
  const chartData = {
    labels: data.map((item) => item.label),
    datasets: [
      {
        data: data.map((item) => item.percentage),
        backgroundColor: data.map((_, index) => predefinedColors[index % predefinedColors.length]),
        hoverBackgroundColor: data.map((_, index) => predefinedColors[index % predefinedColors.length]),
        borderColor: "rgba(0, 0, 0, 0.7)",
        borderWidth: 2,
        cutout: "70%",
      },
    ],
  };
  

  const chartOptions = {
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        labels: {
          color: "#FFFFFF", // White text for the legend
        },
      },
    },
  };

  return (
    <div style={{ width: "100%", maxWidth: "400px", margin: "0 auto" }}>
      <h3
        style={{
          textAlign: "center",
          marginBottom: "16px",
          color: "#FFFFFF", // White text for the title
        }}
      >
        Lawyer Expertise
      </h3>
      <Doughnut data={chartData} options={chartOptions} />
    </div>
  );
};

export default ExpertiseDoughnutChart;
