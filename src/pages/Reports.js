import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import ReportChart from "../components/ReportChart";

function Reports() {

    const [summary, setSummary] = useState([]);

    useEffect(() => {
        loadSummary();
    }, []);

    const loadSummary = async () => {

        try {

            const response = await api.get("/transactions/category-summary");

            setSummary(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load reports");

        }
    };

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <h2 className="mb-4"> 📊 Reports Dashboard</h2>

                <div className="row mb-4">

                    <div className="col-md-6">
                        <div className="card bg-primary text-white shadow">
                            <div className="card-body text-center">
                                <h5>Total Categories</h5>
                                <h2>{summary.length}</h2>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="card bg-success text-white shadow">
                            <div className="card-body text-center">
                                <h5>Total Amount</h5>
                                <h2>
                                    ₹ {
                                        new Intl.NumberFormat("en-IN").format(
                                            summary.reduce(
                                                (sum, item) => sum + item.totalAmount,
                                                0
                                            )
                                        )
                                    }
                                </h2>
                            </div>
                        </div>
                    </div>

                </div>
                <ReportChart summary={summary} />
                <table className="table table-bordered">

                    <thead className="table-dark">

                        <tr>
                            <th>Category</th>
                            <th>Total Amount</th>
                        </tr>

                    </thead>

                    <tbody>

                        {summary.map((item, index) => (

                            <tr key={index}>

                                <td>{item.category}</td>

                                <td>₹ {item.totalAmount}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </>

    );
}

export default Reports;