import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function EditTransaction() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [transaction, setTransaction] = useState({
        type: "",
        category: "",
        amount: "",
        description: "",
        transactionDate: ""
    });

    useEffect(() => {
        loadTransaction();
    }, []);

    const loadTransaction = async () => {

        try {

            const response = await api.get(`/transactions/${id}`);

            setTransaction(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load transaction");

        }

    };
        const handleChange = (e) => {

        setTransaction({
            ...transaction,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.put(`/transactions/${id}`, transaction);

            alert("Transaction Updated Successfully");

            navigate("/transactions");

        } catch (error) {

            console.log(error);

            alert("Failed to Update Transaction");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow">

                    <div className="card-body">

                        <h3 className="mb-4">
                            Edit Transaction
                        </h3>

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

                            <input
                                className="form-control mb-3"
                                name="category"
                                value={transaction.category}
                                onChange={handleChange}
                                placeholder="Category"
                            />

                            <input
                                type="number"
                                className="form-control mb-3"
                                name="amount"
                                value={transaction.amount}
                                onChange={handleChange}
                                placeholder="Amount"
                            />

                            <input
                                className="form-control mb-3"
                                name="description"
                                value={transaction.description}
                                onChange={handleChange}
                                placeholder="Description"
                            />

                            <input
                                type="date"
                                className="form-control mb-3"
                                name="transactionDate"
                                value={transaction.transactionDate}
                                onChange={handleChange}
                            />

                            <button
                                className="btn btn-primary w-100"
                            >
                                Update Transaction
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </>

    );

}

export default EditTransaction;