import React from "react";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function ReportChart({ summary }) {

    const data = {

        labels: summary.map(item => item.category),

        datasets: [

            {

                label: "Expenses",

                data: summary.map(item => item.totalAmount),

                backgroundColor: [

                    "#0d6efd",
                    "#198754",
                    "#dc3545",
                    "#ffc107",
                    "#6f42c1",
                    "#20c997",
                    "#fd7e14"

                ],

                borderWidth: 1

            }

        ]

    };

    const options = {

        responsive: true,

        plugins: {

            legend: {

                position: "bottom"

            },

            title: {

                display: true,

                text: "Expense by Category"

            }

        }

    };

    return (

    <div className="card shadow mt-4">

        <div className="card-body">

            <h4 className="text-center mb-4">
                Expense by Category
            </h4>

            <div
                style={{
                    width: "300px",
                    height: "300px",
                    margin: "0 auto"
                }}
            >

                <Pie
                    data={data}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                position: "bottom"
                            }
                        }
                    }}
                />

            </div>

        </div>

    </div>

);

}

export default ReportChart;