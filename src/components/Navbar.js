import React from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    FaHome,
    FaMoneyCheckAlt,
    FaPlusCircle,
    FaChartPie,
    FaSignOutAlt,
    FaWallet
} from "react-icons/fa";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        if (window.confirm("Are you sure you want to logout?")) {

            localStorage.removeItem("token");

            navigate("/");

        }

    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">

            <div className="container">

                <Link
                    className="navbar-brand fw-bold"
                    to="/dashboard"
                >
                    <FaWallet className="me-2" />
                    Personal Finance Tracker
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarNav"
                >

                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <Link className="nav-link" to="/dashboard">
                                <FaHome className="me-1" />
                                Dashboard
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/transactions">
                                <FaMoneyCheckAlt className="me-1" />
                                Transactions
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/add">
                                <FaPlusCircle className="me-1" />
                                Add
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/reports">
                                <FaChartPie className="me-1" />
                                Reports
                            </Link>
                        </li>

                        <li className="nav-item ms-3">

                            <button
                                className="btn btn-danger btn-sm"
                                onClick={logout}
                            >
                                <FaSignOutAlt className="me-1" />
                                Logout
                            </button>

                        </li>

                    </ul>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;