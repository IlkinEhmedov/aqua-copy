"use client";

import { Box } from "@mui/material";
import {
    CategoryScale,
    Chart as ChartJS,
    Filler,
    LinearScale,
    LineElement,
    PointElement,
    Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
    LineElement,
    PointElement,
    LinearScale,
    CategoryScale,
    Tooltip,
    Filler
);

const Graph = ({ styles }) => {
    const data = {
        labels: ["Jan", "Feb", "Mar", "Apr", "Mai", "Jun"],
        datasets: [
            {
                data: [5500, 5200, 5300, 6000, 7000, 5800],
                borderColor: "#3b82f6",
                backgroundColor: "rgba(59,130,246,0.1)",
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointBackgroundColor: "#3b82f6",
                borderWidth: 2,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                backgroundColor: "#111",
                titleColor: "#fff",
                bodyColor: "#fff",
            },
        },
        scales: {
            x: {
                grid: {
                    display: false,
                },
            },
            y: {
                min: 1000,
                max: 7000,
                ticks: {
                    stepSize: 2000,
                    callback: (value) => `${value / 1000}k`,
                },
                grid: {
                    color: "#eee",
                },
            },
        },
    };

    return (
        <Box className={styles.graph}>
            <Line data={data} options={options} />
        </Box>
    );
};

export default Graph;