import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { FaWallet, FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async () => {

        try {

            const response = await api.post("/users/login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);

            alert("Login Successful");

            navigate("/dashboard");

        } catch (error) {

            console.log(error);

            if (error.response) {
                alert(error.response.data.message || "Invalid Email or Password");
            } else {
                alert("Server not responding");
            }

        }

    };

    return (

        <div
            className="d-flex justify-content-center align-items-center vh-100"
            style={{
                background: "linear-gradient(to right, #4facfe, #00f2fe)"
            }}
        >

            <div
                className="card shadow-lg border-0"
                style={{
                    width: "430px",
                    borderRadius: "20px"
                }}
            >

                <div className="card-body p-5">

                    <div className="text-center">

                        <FaWallet size={60} color="#0d6efd" />

                        <h2 className="fw-bold mt-3">
                            Personal Finance Tracker
                        </h2>

                        <p className="text-muted">
                            Welcome Back!
                        </p>

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Email
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                    </div>

                    <div className="mb-4">

                        <label className="form-label">
                            Password
                        </label>

                        <div className="input-group">

                            <input
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                placeholder="Enter Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <button
                                className="btn btn-outline-secondary"
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>

                        </div>

                    </div>

                    <button
                        className="btn btn-primary w-100 mb-3"
                        onClick={handleLogin}
                    >
                        Login
                    </button>

                    <div className="text-center">

                        <small>
                            Don't have an account?{" "}
                            <Link to="/register">
                                Register
                            </Link>
                        </small>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;