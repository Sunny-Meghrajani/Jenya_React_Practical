import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../feature/auth/authSlice";
import { toast } from "react-toastify";
import "./login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const dispatch = useDispatch();

    const { user, error } = useSelector((state) => state.auth);

    const navigate = useNavigate();
    const [form, setForm] = useState({
        username: "",
        password: ""
    });

    //* function for login----------------- 
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginUser(form));
    };

    useEffect(() => {
        if (user) {
            toast.success("Login Successful");

            setTimeout(() => {
                navigate("/products");
            }, 1000);
        } else {
            toast.error("Login Failed");
        }
    }, [user, error]);

    return (
        <div className="login-page">
            <div className="login-container">
                <h2 className="login-title">Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Username</label>
                        <input
                            type="text"
                            placeholder="Enter username"
                            onChange={(e) =>
                                setForm({ ...form, username: e.target.value })
                            }
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            onChange={(e) =>
                                setForm({ ...form, password: e.target.value })
                            }
                        />
                    </div>

                    <button type="submit">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;