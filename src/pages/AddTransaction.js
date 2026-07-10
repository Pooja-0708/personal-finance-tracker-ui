import React, { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function AddTransaction() {

    const [transaction, setTransaction] = useState({
        type: "INCOME",
        category: "SALARY",
        amount: "",
        description: "",
        transactionDate: ""
    });

    const handleChange = (e) => {
        setTransaction({
            ...transaction,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post("/transactions", transaction);

            alert("Transaction Added Successfully");

            setTransaction({
                type: "INCOME",
                category: "SALARY",
                amount: "",
                description: "",
                transactionDate: ""
            });

        } catch (error) {

            console.log(error);

            alert("Failed to Add Transaction");

        }

    };

    return (
        <>
        <Navbar />

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h3 className="mb-4">Add Transaction</h3>

                    <form onSubmit={handleSubmit}>

                        <select
                            className="form-control mb-3"
                            name="type"
                            value={transaction.type}
                            onChange={handleChange}
                        >
                            <option value="INCOME">INCOME</option>
                            <option value="EXPENSE">EXPENSE</option>
                        </select>

                        <select
                            className="form-control mb-3"
                            name="category"
                            value={transaction.category}
                            onChange={handleChange}
                        >
                            <option value="SALARY">SALARY</option>
                            <option value="FOOD">FOOD</option>
                            <option value="FUEL">FUEL</option>
                            <option value="SHOPPING">SHOPPING</option>
                            <option value="RENT">RENT</option>
                            <option value="BONUS">BONUS</option>
                            <option value="OTHER">OTHER</option>
                        </select>

                        <input
                            type="number"
                            className="form-control mb-3"
                            placeholder="Amount"
                            name="amount"
                            value={transaction.amount}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="Description"
                            name="description"
                            value={transaction.description}
                            onChange={handleChange}
                        />

                        <input
                            type="date"
                            className="form-control mb-3"
                            name="transactionDate"
                            value={transaction.transactionDate}
                            onChange={handleChange}
                        />

                        <button className="btn btn-success w-100">
                            Add Transaction
                        </button>

                    </form>

                </div>

            </div>

        </div>

        </>

    );

}

export default AddTransaction;