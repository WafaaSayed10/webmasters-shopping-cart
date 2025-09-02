import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from "react-helmet";

export default function Login({setIsLoggedIn}){
    const [name, setName] = useState('')
    const [password, setPassword] = useState('')
    const nameRef = useRef(null);
    const navigate = useNavigate();
    const getUserName = localStorage.getItem("userName");
    const getPassword = localStorage.getItem("password");
    useEffect(() => {
            nameRef.current.focus();
        }, []);
    const signIn = (e)=> {
        e.preventDefault();
        if (name === "" || password === "") {
            alert("Fill Your Data");
        } else {
            if (getUserName && getUserName.trim() === name && getPassword && getPassword.trim() === password) {
                setIsLoggedIn(true)
                setTimeout(() => {
                    navigate('/');
                }, 500)
            } else {
                alert("not valid")
            }
        }
    }
    
    return(
        <>
        <Helmet>
            <title>Login Page</title>
        </Helmet>
        <main className="bg-[#007bff] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] sm:w-1/2 text-center p-[30px]">
            <h2 className="text-white text-[25px] sm:text-[50px] tracking-wider font-franklin">Login User</h2>
            <form onSubmit={signIn}>
                <input type="text" ref={nameRef} value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter User Name" className="block w-full mx-[0] my-[5px] h-[30px] border border-[#ddd] p-[5px] outline-none font-[cursive]" />
                <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter User password" className="block w-full mx-[0] my-[5px] h-[30px] border border-[#ddd] p-[5px] outline-none font-[cursive]" />
                <input type="submit" value="Sign In" className="block w-full mx-[0] my-[5px] h-[30px] border border-[#ddd] p-[5px] outline-none hover:opacity-50 cursor-pointer bg-[#f0f0f0] font-[cursive]" />
                <div className="font-franklin">
                    Sign up Now? <Link to="/register" className="text-light">Register</Link>
                </div>
            </form>
        </main>
        </>
    )
}