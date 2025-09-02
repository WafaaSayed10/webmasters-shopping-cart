import React from "react";
import { FaHeart } from "react-icons/fa";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';
import { Helmet } from "react-helmet";

import { Autoplay } from 'swiper/modules';

export default function Cart({cart, RemoveFromCartEvent, increaseQty, decreaseQty, totalPrice, favorites, RemoveFromFavoriteEvent}){
    return(
        <>
        <Helmet>
            <title>Products Page</title>
        </Helmet>
        <section className="fav pt-4 mt-[4rem] mb-[5rem] font-franklin">
            <div className="container w-[73%] m-auto mt-4 pt-4">
                <div className="products grid grid-cols-1 md:grid-cols-2 gap-8 " >
                    {cart?.map((item)=>
                    <div id="product-${item.id}" className="product-item transition duration-500 hover:scale-110 mb-4" key={item.id}>
                        <div className="card border border-[#17A2B8] rounded shadow pt-4 pl-2 pr-4">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                <div>
                                    <img className="product-item-img card-img-top ml-3 mt-4 object-cover" src={item.imageURL} alt="Card image"/>
                                </div>
                                <div className="col-span-2">
                                    <div className="product-item-desc card-body pb-0">
                                        <p className="card-title text-base text-[#212529] font-medium mb-3">Product: {item.title}.</p>
                                        <p className="card-text text-base text-[#212529] font-medium mb-3">Category: {item.category}.</p>
                                        <p className="color text-base text-[#212529] font-medium mb-3">Color: {item.color}.</p>
                                        <p className="card-price text-base text-[#212529] font-medium mb-4">Price: <span><del>{item.price} </del> EGP {item.salePrice}</span></p>
                                    </div>
                                    <div className="product-item-action flex justify-between items-center">
                                        <button id="remove-btn-${item.id}" className="RemoveFromCartBtn btn btn-primary d-inline-block mb-2 px-3 py-2 bg-[#007bff] text-[#fff] rounded font-semibold hover:bg-[#0069D9] transition duration-300" onClick={()=>RemoveFromCartEvent(item)}>Remove From Cart</button>
                                        <span className="text-red-600 mins p-0 m-0 text-[30px] cursor-pointer" onClick ={()=>decreaseQty(item.id)}>-</span>
                                        <span className="text-green-600 pls p-0 m-0 text-[30px] cursor-pointer" onClick ={()=>increaseQty(item.id)}>+</span>
                                        <div className="text-[#007bff] text-[25px]" id="quantity-${item.id}">{item.quantity}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    )}
                </div>
            </div>
            <div className="total flex justify-center border-b mb-4 pt-2 pb-4 text-[20px]">
                <h5 className="totalTitle mr-3">Total</h5>
                <div className="totalPrice mr-2">{totalPrice}</div>
            </div>
            <div className="bg-[#007bff] mt-[70px] py-[100px]">
                <Swiper
                slidesPerView={3}
                spaceBetween={30}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                loop={true}
                breakpoints={{
                    0: {
                    slidesPerView: 1,
                    },
                    640: {
                    slidesPerView: 2,
                    },
                    1024: {
                    slidesPerView: 3,
                    },
                }}
                modules={[Autoplay, Navigation]}
                navigation={true}
                slidesPerGroup={3}
                className="mySwiper w-[73%] "
                >
                {favorites.map((item) => (
                    <SwiperSlide key={item.id}>
                    <div className="card border rounded p-3 shadow bg-[#fff] border-info pt-3">
                        <img className="product-item-img card-img-top m-auto w-[80%] h-[150px]" src={item.imageURL} alt="Card image"/>
                        <div className="grid grid-cols-6">
                            <div className="product-itm-desc card-body col-span-5 mt-4">
                                <p className="card-title mb-3">Product: {item.title}.</p>
                                <p className="card-text">Category: {item.category}.</p>
                            </div>
                            <div className="product-item-action flex justify-end items-end">
                                <FaHeart className="text-[#007bff] cursor-pointer text-[30px]" onClick={()=>RemoveFromFavoriteEvent(item)}/>
                            </div>
                        </div>
                    </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            </div>
        </section>
        </>
    )
}