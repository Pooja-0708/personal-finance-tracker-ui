import React from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function DashboardChart({ income, expense }) {

    const data = {
        labels: ["Income", "Expense"],
        datasets: [
            {
                label: "Amount (₹)",
                data: [income, expense],
                backgroundColor: [
                    "#198754",
                    "#dc3545"
                ]
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: false
            }
        }
    };

    return (
        <div className="card shadow mt-5">
            <div className="card-body">
                <h4 className="text-center mb-4">
                    Income vs Expense
                </h4>

            <div style={{ height: "320px" }}>
                <Bar
                    data={data}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                display: false
                            }
                        }
                    }}
                />
            </div>
            </div>
        </div>
    );
}

export default DashboardChart;