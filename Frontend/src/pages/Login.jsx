import { FaUser, FaLock } from "react-icons/fa";
import "../styles/style.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api/api";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const login = (e) => {

        e.preventDefault();

        API.post("/auth/login", {

            username,

            password

        })

        .then((res) => {

            if (res.data === "LOGIN_SUCCESS") {

                localStorage.setItem("username", username);

                navigate("/dashboard");

            }

            else if (res.data === "INVALID_PASSWORD") {

                alert("Incorrect Password");

            }

            else {

                alert("User Not Found");

            }

        })

        .catch(() => {

            alert("Server Error");

        });

    };

    return (

        <div className="login">

            <div className="loginLeft">

                <h1>TrustHive</h1>

                <h2>Customer Management System</h2>

            </div>

            <div className="loginRight">

                <form className="loginCard" onSubmit={login}>

                    <h1>LOGIN</h1>

                    <p>Welcome Back</p>

                    <div className="inputGroup">

                        <label>Username</label>

                        <div className="inputBox">

                            <FaUser className="inputIcon"/>

                            <input

                                type="text"

                                value={username}

                                onChange={(e)=>setUsername(e.target.value)}

                                placeholder="Enter Username"

                            />

                        </div>

                    </div>

                    <div className="inputGroup">

                        <label>Password</label>

                        <div className="inputBox">

                            <FaLock className="inputIcon"/>

                            <input

                                type="password"

                                value={password}

                                onChange={(e)=>setPassword(e.target.value)}

                                placeholder="Enter Password"

                            />

                        </div>

                    </div>

                    <button className="loginBtn">

                        Login

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Login;