import React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const checkLogin = () => {
        const storedUsername = localStorage.getItem("username", username);
        const storedPassword = localStorage.getItem("password", password);

        if (storedUsername === username && storedPassword === password) {
            navigate("/")
        } else {
            setError("wrong password or username")
        }
    };

    return (
        <div>
            <h1>Log In</h1>
            <br />
            <input type="text" placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <br />
            <button onClick={checkLogin}>Log In</button>
            <p>{error}</p>
            <br />
            <p>don't have an account?</p>
            <button onClick={ () => navigate("/signup")}>Sign Up</button>
        </div>
    );
};

export default Login;