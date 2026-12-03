import React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"

function isValidPassword(password, username) {
    if (password.length < 8) {
        return false;
    }
    if (password.indexOf(" ") !== -1) {
        return false;
    }
    if (password.indexOf(username) !== -1) {
        return false;
    }
    else {
        return true;
    }
}

function Signup() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("")
    const navigate = useNavigate();

    const addStorage = () => {
        if (!isValidPassword(password, username)){
            setError("your password must contain 8 characters, no spaces and can't contain your username");
            setSuccess("")
            return;
        }
        localStorage.setItem("username", username);
        localStorage.setItem("password", password);
        setSuccess("you have signed up! log in through the log in page below:" ); 
        setError("")
    };

    return (
        <div>
            <h1>Sign Up</h1>
            <br />
            <p> a valid password requires 8 characters, no blank spaces and can't contain your username</p>
            <input type="text" placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <br />
            <button onClick={addStorage}>Sign Up</button>
            <p>{error}</p>
            <p>{success}</p>
             <br />
            <p>already have an account?</p>
            <button onClick={ () => navigate("/login")}>Log In</button>
        </div>
    );
};

export default Signup;
