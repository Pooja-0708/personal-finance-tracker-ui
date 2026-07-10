import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import DashboardChart from "../components/DashboardChart";
import {
    FaWallet,
    FaArrowUp,
    FaArrowDown,
    FaList
} from "react-icons/fa";

function Dashboard() {

    const [dashboard, setDashboard] = useState({
        totalIncome: 0,
        totalExpense: 0,
        currentBalance: 0,
        totalTransactions: 0
    });

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            const response = await api.get("/dashboard");

            setDashboard(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load dashboard");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                {/* Dashboard Heading */}

                <div className="text-center mb-5">

                    <h2 className="fw-bold text-primary">
                        Personal Finance Dashboard
                    </h2>

                    <p className="text-muted">
                        Track your income, expenses and financial growth
                    </p>

                </div>

                {/* Dashboard Cards */}

                <div className="row g-4">

                    <div className="col-md-3">

                        <div
                        className="card shadow border-0 bg-primary text-white"
                        style={{
                            transition: "0.3s",
                            borderRadius: "15px"
                        }}
                    >

                            <div className="card-body text-center">

                                <FaWallet size={45} />

                                <h5 className="mt-3">
                                    Current Balance
                                </h5>

                                <h3>
                                    ₹ {dashboard.currentBalance}
                                </h3>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card shadow border-0 bg-success text-white">

                            <div className="card-body text-center">

                                <FaArrowUp size={45} />

                                <h5 className="mt-3">
                                    Total Income
                                </h5>

                                <h3>
                                    ₹ {dashboard.totalIncome}
                                </h3>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card shadow border-0 bg-danger text-white">

                            <div className="card-body text-center">

                                <FaArrowDown size={45} />

                                <h5 className="mt-3">
                                    Total Expense
                                </h5>

                                <h3>
                                    ₹ {dashboard.totalExpense}
                                </h3>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card shadow border-0 bg-dark text-white">

                            <div className="card-body text-center">

                                <FaList size={45} />

                                <h5 className="mt-3">
                                    Total Transactions
                                </h5>

                                <h3>
                                    {dashboard.totalTransactions}
                                </h3>

                            </div>

                        </div>

                    </div>

                </div>

                <DashboardChart
                    income={dashboard.totalIncome}
                    expense={dashboard.totalExpense}
                />

                {/* Footer */}

                <div className="text-center mt-5">

                    <hr />

                    <p className="text-muted">
                        Personal Finance Tracker © 2026
                    </p>

                </div>

            </div>

        </>

    );

}

export default Dashboard;