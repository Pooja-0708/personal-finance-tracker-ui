import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { FaUserPlus } from "react-icons/fa";

function Register() {

    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {

        try {

            await api.post("/users/register", {
                fullName,
                email,
                password
            });

            alert("Registration Successful");

            navigate("/");

        } catch (error) {

            console.log(error);

            alert("Registration Failed");

        }

    };

    return (

        <div
            className="d-flex justify-content-center align-items-center vh-100"
            style={{
                background: "linear-gradient(to right,#4facfe,#00f2fe)"
            }}
        >

            <div
                className="card shadow-lg border-0"
                style={{
                    width: "450px",
                    borderRadius: "20px"
                }}
            >

                <div className="card-body p-5">

                    <div className="text-center mb-4">

                        <FaUserPlus
                            size={60}
                            color="#0d6efd"
                        />

                        <h2 className="mt-3">
                            Register
                        </h2>

                    </div>

                    <input
                        className="form-control mb-3"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) =>
                            setFullName(e.target.value)
                        }
                    />

                    <input
                        type="email"
                        className="form-control mb-3"
                        placeholder="Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                    />

                    <input
                        type="password"
                        className="form-control mb-4"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                    />

                    <button
                        className="btn btn-success w-100"
                        onClick={handleRegister}
                    >
                        Register
                    </button>

                    <div className="text-center mt-3">

                        <small>

                            Already have an account?

                            <Link to="/">
                                Login
                            </Link>

                        </small>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Register;