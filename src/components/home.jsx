import React, { useState } from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function Home({products, toggleCart, toggleFavorite, isInCart, isFav, isLoggedIn}){
    const [searchOption, setSearchOption] = useState('searchTittle');
    const [searchTerm, setSearchTerm] = useState("");
    const filteredProducts = products.filter((product) => {
        const value = searchTerm.toLowerCase();
        if (!value) return false;
        if (searchOption === "searchTittle") {
            return product.title.toLowerCase().includes(value);
        } else if (searchOption === "searchCategory") {
            return product.category.toLowerCase().includes(value);
        }
        return true;
    });
    const getUserName = localStorage.getItem("userName");
    console.log(getUserName);
    const navigate=useNavigate()
    const handleFavoriteClick = (item) => {
        if (isLoggedIn) {
            toggleFavorite(item);
        } else {
            navigate("/login");
        }
    };
    const handleAddClick = (item) => {
        if (isLoggedIn) {
            toggleCart(item);
        } else {
            navigate("/login");
        }
    };
    return(
        <>
        <div className="">
            <main className="bg-[#f8f9fa] pt-6 mt-[70px]">
                <section className="searchDiv grid grid-cols-1 sm:grid-cols-2 gap-4 w-[73%] m-auto">
                    <div id="btnSeach" className="form-group p-0 w-full">
                        <select className="focus:ring focus:ring-blue-200 focus:outline-none border border-gray-300 rounded w-full text-[#007bff] px-3 h-[38px] font-franklin" id="searchOption" value={searchOption} onChange={(e)=>setSearchOption(e.target.value)}>
                            {/* <option value="">Search By</option> */}
                            <option value="searchTittle">Search By Title</option>
                            <option value="searchCategory">Search By Category</option>
                        </select>
                    </div>
                    <input
                        className="focus:ring focus:ring-blue-200 focus:outline-none border border-gray-300 rounded mb-6 pl-3 h-[38px] font-franklin text-[#495057] placeholder-[#495057]"
                        type="text"
                        id="search"
                        placeholder={
                            searchOption === 'searchTittle'
                            ? 'Search By Title'
                            : 'Search By Category'
                        }
                        value={searchTerm}
                        onChange={(e)=>setSearchTerm(e.target.value)}
                    />
                </section>
            </main>
            {/* ----------------------------------------------*/}
            <div className="my-12 mx-auto relative">
                <div className="w-[73%] m-auto">
                    <div className="products grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {searchTerm ? 
                        <>{filteredProducts?.map((item)=>(
                        <div className="product-item mb-4" key={item.id}>
                            <div className="card border border-[#17A2B8] rounded shadow pt-3 px-6 font-franklin transition-transform duration-500 hover:scale-110">
                                <img className="product-item-img card-img-top m-auto object-cover" src={item.imageURL} alt="Card image"
                                    style={{ height: "200px"}}/>
                                <div className="product-itm-desc card-body pb-0 py-3">
                                    <p className="card-title text-base text-[#212529] font-medium mb-2">Product: {item.title}</p>
                                    <p className="card-tex text-base text-[#212529] font-medium mb-2">Category :{item.category}.</p>
                                    <p className="color text-base text-[#212529] font-medium mb-2">Color: {item.color}</p>
                                    <p className="card-price text-base text-[#212529] font-medium mb-2">Price: <span> <del className="text-base text-gray-800 font-medium">{item.price} EGP</del>  {item.salePrice} EGP</span></p>
                                </div>
                                <div className="product-item-action flex justify-between">
                                    <div onClick={()=>handleAddClick(item)}>
                                        <button className="AddToCartBtn btn btn-primary mb-2 px-3 py-2 bg-[#007bff] text-[#fff] rounded font-semibold hover:bg-[#0069D9] transition duration-300">{isInCart(item)?"Remove From Cart":"Add To Cart"}</button>
                                    </div>
                                    <div onClick={isLoggedIn?()=>toggleFavorite(item):()=>navigate("/login")}>
                                        {isFav(item)?
                                        <FaHeart className="text-[#007bff] cursor-pointer text-[30px]"/>:
                                        <FaRegHeart className="text-[#5bc0de] cursor-pointer text-[30px]"/>
                                        }
                                    </div>
                                </div>
                            </div>
                        </div> )
                        )}</>
                        :
                        <>{products.map((item)=>(
                        <div className="product-item mb-4" key={item.id}>
                            <div className="card border border-[#17A2B8] rounded shadow pt-3 px-6 font-franklin transition-transform duration-500 hover:scale-110">
                                <img className="product-item-img card-img-top m-auto object-cover" src={item.imageURL} alt="Card image"
                                    style={{ height: "200px"}}/>
                                <div className="product-itm-desc card-body pb-0 py-3">
                                    <p className="card-title text-base text-[#212529] font-medium mb-2">Product: {item.title}</p>
                                    <p className="card-tex text-base text-[#212529] font-medium mb-2">Category :{item.category}.</p>
                                    <p className="color text-base text-[#212529] font-medium mb-2">Color: {item.color}</p>
                                    <p className="card-price text-base text-[#212529] font-medium mb-2">Price: <span> <del className="text-base text-gray-800 font-medium">{item.price} EGP</del>  {item.salePrice} EGP</span></p>
                                </div>
                                <div className="product-item-action flex justify-between">
                                    <div onClick={()=>handleAddClick(item)}>
                                        <button className="AddToCartBtn btn btn-primary mb-2 px-3 py-2 bg-[#007bff] text-[#fff] rounded font-semibold hover:bg-[#0069D9] transition duration-300">{isInCart(item)?"Remove From Cart":"Add To Cart"}</button>
                                    </div>
                                    <div onClick={()=>handleFavoriteClick(item)}>
                                        {isFav(item)?
                                        <FaHeart className="text-[#007bff] cursor-pointer text-[30px]"/>:
                                        <FaRegHeart className="text-[#5bc0de] cursor-pointer text-[30px]"/>
                                        }
                                    </div>
                                </div>
                            </div>
                        </div> )
                        )}</>
                        }
                    </div>
                </div>
            </div>
            {/*-- ---------------------------------------------- */}
            <div className="flex justify-center mb-4 font-franklin">
                <ul className="pagination border rounded w-fit flex">
                    <li className="page-item disabled px-3 py-2">
                        <a className="page-link text-gray-600" href="javascript:void(0);">Previous</a>
                    </li>
                    <li className="page-item active px-3 py-2 bg-[#007bff] text-[#fff]">
                        <a className="page-link" href="javascript:void(0);">1</a>
                    </li>
                    <li className="page-item px-3 py-2 text-[#007bff]">
                        <a className="page-link" href="javascript:void(0);">2</a>
                    </li>
                    <li className="page-item px-3 py-2">
                        <a className="page-link text-[#007bff] " href="javascript:void(0);">Next</a>
                    </li>
                </ul>
            </div>
        </div>
        </>
    )
}