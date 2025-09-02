import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from '../assets/images/14603825_5484736.jpg'
import logo2 from '../assets/images/logo3.png'
import { FaShoppingCart } from "react-icons/fa";
import { useLocation } from "react-router-dom";

export default function Navbar({cart, setCart, setFavorites, totalPrice, increaseQty, decreaseQty, isLoggedIn, setIsLoggedIn}){
    const navigate= useNavigate()
    const logOut=()=>{
        localStorage.removeItem("userName");
        setIsLoggedIn(false)
        navigate("/")
        setCart([])
        setFavorites([])
    }
    const getUserName = localStorage.getItem("userName");
    const location = useLocation();
    const [openCartModal, setOpenCartModal]= useState(false)
    const openCartPage=()=>{
        setOpenCartModal(false)
        navigate("/cart")
    }
    return(
        <>
        <header className="bg-[#007bff] fixed top-0 w-full z-[200]" style={{height: "70px"}}>
            <div className="w-[73%] m-auto h-full">
                <div className="header-content flex justify-between items-center h-full">
                    <Link to="/" className="brand h-full w-[100px]">
                        {location.pathname==="/cart"?
                        <img src={logo2} alt="Logo" id="logo-image" className="w-full h-full" />:
                        <img src={logo} alt="Logo" id="logo-image" className="w-full h-full" />}
                    </Link>
                    <nav>
                        {!isLoggedIn?<ul id="links" className="flex font-franklin text-[#fff]">
                            <li className="sm:min-w-[80px] sm:p-[3px] mx-[4px] hover:underline"><Link to="/login">Sign In</Link></li>
                            <li className="sm:min-w-[80px] sm:p-[3px] mx-[4px] hover:underline"><Link to="/register" >Sign up</Link></li>
                        </ul>:
                        <><h3 id="user" className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 capitalize text-[#fff] hidden md:block text-[28px] font-franklin font-semibold">Welcom {getUserName}</h3>
                        <ul id="userInfo" className="flex justify-between gap-2 items-center my-[1rem]">
                            <li className="shoppingCart text-decoration-none relative">
                                <FaShoppingCart className="mx-4 text-white text-[28px] cursor-pointer" onClick={()=>setOpenCartModal(!openCartModal)}/>
                                {cart.length>0&&<span className="badge absolute w-[20px] h-[20px] bg-[#fff] text-[#007bff] text-center rounded-full -top-[10px] right-[8px] text-[15px] font-franklin">{cart.length}</span>}
                                {openCartModal&&<div className="cartsProudect bg-[#007bff] py-1 rounded text-center p-2 w-[300px] font-franklin absolute top-[49px] -left-[90px]">
                                    {cart.map((item)=>
                                    <div className="buyProudect rounded px-4 bg-[#f8f9fa] py-[1px] mb-3 text-[#007bff]" key={item.id}>
                                        <div id="buyProudectItem-${item.id}" className="grid grid-cols-6 my-2 px-2">
                                            <span className="col-span-3">{item.title}</span>
                                            <span className="" id="quantity-${item.id}">{item.quantity}</span>
                                            <span className="text-red-600 mins cursor-pointer" onClick={()=> decreaseQty(item.id)}>-</span>
                                            <span className="text-[#28a745] pls cursor-pointer" onClick={()=> increaseQty(item.id)}>+</span>
                                        </div> 
                                    </div>
                                    )}
                                    <div className="total flex justify-around border-t mb-2 pt-2 mx-2">
                                        <h5 className="totalTitle mr-3 text-[#fff] text-[20px]">Total</h5>
                                        <div className="totalPrice mr-2 text-primary bg-light px-3 h-[30%]">{totalPrice} EGP</div>
                                    </div>
                                    <button className="ViewPro btn bg-[#f8f9fa] rounded font-franklin w-full text-[#007bff] mb-1 px-[12px] py-[6px] hover:bg-[#DAE0E5] hover:text-[#0056B3]">
                                        <button onClick={()=>openCartPage()}>View all Proudcts</button>
                                    </button>
                                </div>}
                            </li>
                            <li className="min-w-[80px] p-[3px] mx-[4px] text-[#fff] font-franklin ">
                                <button className="hover:underline" id="logOut" onClick={()=>logOut()}> Log Out</button>
                            </li>
                        </ul>
                        </>}
                    </nav>
                </div>
            </div>
        </header>
        </>
    )
}