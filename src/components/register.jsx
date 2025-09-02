import React, { useState, useEffect, useRef  } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from "react-helmet";

export default function Register(){
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const nameRef = useRef(null);
    const navigate = useNavigate();
    useEffect(() => {
        nameRef.current.focus();
    }, []);
    const signUp=(e)=>{
        e.preventDefault();
        if (name === "" || password === "" || email === "") {
            alert("please Fill The Empty")        
        } else {
            localStorage.setItem("userName" , name);
            localStorage.setItem("password" , password);
            localStorage.setItem("email" , email);
            setTimeout(() => {
                navigate('/login');
            }, 500);
        }  
    }
    
    return(
        <>
        <Helmet>
            <title>Register Page</title>
        </Helmet>
        <section className="bg-[#007bff] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] sm:w-1/2 text-center p-[30px]">
            <h2 className="text-white text-[25px] whitespace-nowrap sm:text-[40px] md:text-[50px] tracking-wider font-franklin">Register User</h2>
            <form onSubmit={signUp}>
                <input type="text" ref={nameRef} value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter User Name" className="block w-full mx-[0] my-[5px] h-[30px] border border-[#ddd] p-[5px] outline-none font-[cursive]"/>
                <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter User Email" className="block w-full mx-[0] my-[5px] h-[30px] border border-[#ddd] p-[5px] outline-none font-[cursive]"/>
                <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter User password" className="block w-full mx-[0] my-[5px] h-[30px] border border-[#ddd] p-[5px] outline-none font-[cursive]"/>
                <input type="submit" value="Sign up" className="block w-full mx-[0] my-[5px] h-[30px] border border-[#ddd] p-[5px] outline-none hover:opacity-50 cursor-pointer bg-[#f0f0f0] font-[cursive]"/>
                <div className="font-franklin">
                    Have Already Account? <Link to="/login" className="text-light">Login</Link>
                </div>
            </form>
        </section>
        </>
    )
}