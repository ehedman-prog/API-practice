import React from "react";
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom"

function Login() {
    const [search, setSearch] = useState("");
    const [list, setList] = useState([]);
    const addStorage = () => {
        localStorage.setItem("key", search);
        setSearch("");
        setList((l) => [...l, localStorage.getItem("key")]);
    }
    const clearList = () => {
        localStorage.clear();
    }
    useEffect(() => {
        setList([ localStorage.getItem("key")]);
    }, []);

    return (
        <div>
            <h1>Log In</h1>
            <br />
            <input  type="text" placeholder="username" value={search} onChange={(e)=> setSearch(e.target.value)}/>
            <button onClick={addStorage}>Log In</button>
            <button onClick={clearList}>Clear</button>
            <ul>
                {list.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
};

export default Login;
 
 //<input type="text" placeholder="password"/>
            //<br />