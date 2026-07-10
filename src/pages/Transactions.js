import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Transactions() {

    const [transactions, setTransactions] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        loadTransactionsPage(0);
    }, []);

    // Load Transactions with Pagination
    const loadTransactionsPage = async (pageNumber) => {

        try {

            const response = await api.get(
                `/transactions/page?page=${pageNumber}&size=5`
            );

            setTransactions(response.data.content);
            setPage(response.data.number);
            setTotalPages(response.data.totalPages);

        } catch (error) {

            console.log(error);
            alert("Unable to load transactions");

        }

    };

    // Search Transactions
    const searchTransactions = async () => {

        if (!startDate || !endDate) {
            alert("Please select both Start Date and End Date");
            return;
        }

        try {

            const response = await api.get(
                `/transactions/search?startDate=${startDate}&endDate=${endDate}`
            );

            setTransactions(response.data);

        } catch (error) {

            console.log(error);
            alert("Search Failed");

        }

    };

    // Delete Transaction
    const deleteTransaction = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this transaction?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(`/transactions/${id}`);

            alert("Transaction Deleted Successfully");

            loadTransactionsPage(page);

        } catch (error) {

            console.log(error);
            alert("Failed to delete transaction");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <h2 className="text-center mb-4">
                    Transactions
                </h2>

                <div className="row mb-4">

                    <div className="col-md-3">
                        <input
                            type="date"
                            className="form-control"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>

                    <div className="col-md-3">
                        <input
                            type="date"
                            className="form-control"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>

                    <div className="col-md-3">
                        <button
                            className="btn btn-primary w-100"
                            onClick={searchTransactions}
                        >
                            Search
                        </button>
                    </div>

                    <div className="col-md-3">
                        <button
                            className="btn btn-secondary w-100"
                            onClick={() => loadTransactionsPage(0)}
                        >
                            Reset
                        </button>
                    </div>

                </div>

                <table className="table table-hover shadow rounded">

                    <thead className="table-dark">

                        <tr>
                            <th>ID</th>
                            <th>Date</th>
                            <th>Type</th>
                            <th>Category</th>
                            <th>Amount</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {transactions.map((transaction) => (

                            <tr key={transaction.id}>

                                <td>{transaction.id}</td>
                                <td>{transaction.transactionDate}</td>
                                <td>
                                    {transaction.type === "INCOME" ? (
                                        <span className="badge bg-success">
                                            INCOME
                                        </span>
                                    ) : (
                                        <span className="badge bg-danger">
                                            EXPENSE
                                        </span>
                                    )}
                                </td>
                                <td>{transaction.category}</td>
                                <td
                                    className={
                                        transaction.type === "INCOME"
                                            ? "text-success fw-bold"
                                            : "text-danger fw-bold"
                                    }
                                >
                                    ₹ {transaction.amount}
                                </td>
                                <td>{transaction.description}</td>

                                <td>

                                    <button
                                        className="btn btn-outline-warning btn-sm me-2"
                                        onClick={() => navigate(`/edit/${transaction.id}`)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-outline-danger btn-sm"
                                        onClick={() => deleteTransaction(transaction.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

                <div className="d-flex justify-content-between align-items-center mt-3">

                    <button
                        className="btn btn-secondary"
                        disabled={page === 0}
                        onClick={() => loadTransactionsPage(page - 1)}
                    >
                        Previous
                    </button>

                    <h5 className="mb-0">
                        Page {page + 1} of {totalPages}
                    </h5>

                    <button
                        className="btn btn-secondary"
                        disabled={page + 1 >= totalPages}
                        onClick={() => loadTransactionsPage(page + 1)}
                    >
                        Next
                    </button>

                </div>

            </div>

        </>

    );

}

export default Transactions;