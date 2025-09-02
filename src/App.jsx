import './App.css'
import { Routes, Route } from 'react-router-dom';
import Home from './components/home';
import Login from './components/login';
import Register from './components/register';
import Cart from './components/cart'
import Navbar from './components/navbar';
import { useState, useEffect } from 'react';
import img1 from './assets/images/Labtop1.jpg'
import img2 from './assets/images/Labtop2.jpg'
import img3 from './assets/images/Labtop3.jpg'
import img4 from './assets/images/Labtop4.jpg'
import img5 from './assets/images/Earbuds1.jpg'
import img6 from './assets/images/Earbuds.jpg'
import img7 from './assets/images/Earbuds3.jpg'
import img8 from './assets/images/Earbuds4.jpg'
import img9 from './assets/images/Over Ear1.jpg'
import img10 from './assets/images/smartwatch1.jpg'
import img11 from './assets/images/smartwatch2.jpg'
import img12 from './assets/images/smartwatch3.jpg'
import img13 from './assets/images/phone1.jpg'
import img14 from './assets/images/phone2.jpg'
import img15 from './assets/images/phone3.jpg'
import img16 from './assets/images/phone4.jpg'
import img17 from './assets/images/phone5.jpg'
import img18 from './assets/images/phone6.jpg'
import img19 from './assets/images/phone7.jpg'

function App() {
  const products= 
    [
      { id: 1, title: "Dell G15-5520", category: "Labtop", color: "Black", price: "36870", salePrice: "36270", imageURL: img1 },
      { id: 2, title: "Lenovo V15", category: "Labtop", color: "gray", price: "13333", salePrice: "13011", imageURL: img2 },
      { id: 3, title: "HP Victus", category: "Labtop", color: "Black", price: "47699", salePrice: "47438", imageURL: img3 },
      { id: 4, title: "Dell Vostro", category: "Labtop", color: "Black", price: "29660", salePrice: "29320", imageURL: img4 },
      { id: 5, title: "R50i", category: "Earbuds", color: "Black", price: "1699", salePrice: "1399", imageURL: img5 },
      { id: 6, title: "R100", category: "Earbuds", color: "White", price: "1600", salePrice: "1499", imageURL: img6 },
      { id: 7, title: "Life P2", category: "Earbuds", color: "Black", price: "2899", salePrice: "2699", imageURL: img7 },
      { id: 8, title: "Life Note E", category: "Earbuds", color: "Black", price: "2485", salePrice: "1600", imageURL: img8 },
      { id: 9, title: "Generic", category: "Over Ear", color: "Blue", price: "215", salePrice: "185", imageURL: img9 },
      { id: 10, title: "Panduo", category: "smart watch", color: "Green", price: "450", salePrice: "375", imageURL: img10 },
      { id: 11, title: "Muktrics", category: "smart watch", color: "Black", price: "400", salePrice: "350", imageURL: img11 },
      { id: 12, title: "BigPlayer", category: "smart watch", color: "Brown", price: "730", salePrice: "650", imageURL: img12 },
      { id: 13, title: "Samsung Galaxy A34", category: "phone", color: "Awesome Silver", price: "11286", salePrice: "10400", imageURL: img13 },
      { id: 14, title: "A24", category: "phone", color: "Black", price: "49900", salePrice: "38090", imageURL: img14 },
      { id: 15, title: "Oppo Reno 8T", category: "phone", Gold: "gray", price: "12793", salePrice: "12.445", imageURL: img15 },
      { id: 16, title: "Galaxy S22", category: "phone", color: "Green", price: "24299", salePrice: "24899", imageURL: img16 },
      { id: 17, title: "Galaxy S22 Ultra", category: "phone", color: "Phantom Black", price: "32800", salePrice: "33400", imageURL: img17 },
      { id: 18, title: "Galaxy S21", category: "phone", color: "Light Green", price: "21990", salePrice: "19299", imageURL: img18 },
      { id: 19, title: "Galaxy Z Fold5", category: "phone", color: "	Light blue", price: "73930", salePrice: "66000", imageURL: img19 },
  ]
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [favorites, setFavorites] = useState(() => {
    const savedFavs = localStorage.getItem("favorites");
    return savedFavs ? JSON.parse(savedFavs) : [];
  });
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const isInCart = (product) => cart.some((item) => item.id === product.id);
  const isFav = (product) => favorites.some((item) => item.id === product.id);
  const toggleCart = (product) => {
    if (isInCart(product)) {
      setCart(cart.filter((item) => item.id !== product.id));
    } else {
      setCart([...cart, {...product,quantity:1}]);
    }
  };

  const toggleFavorite = (product) => {
    if (isFav(product)) {
      setFavorites(favorites.filter((item) => item.id !== product.id));
    } else {
      setFavorites([...favorites, product]);
    }
  };

  const increaseQty = (productId) => {
    const updatedCart = cart.map((item) =>
      item.id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };
  const decreaseQty = (productId) => {
    const updatedCart = cart.map((item) => {
      if (item.id === productId) {
        if (item.quantity === 1) {
          return null; // علامة لحذف العنصر
        } else {
          return { ...item, quantity: item.quantity - 1 };
        }
      }
      return item;
    }).filter(Boolean); // يشيل العناصر اللي هي null

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };
  const totalPrice = cart.reduce(
    (sum, item) => sum + parseInt(item.salePrice) * item.quantity,
    0
  );
  return (
    <>
      <Navbar cart={cart} setCart={setCart} setFavorites={setFavorites} totalPrice={totalPrice} increaseQty={increaseQty} decreaseQty={decreaseQty} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn}/>
      <Routes>
        <Route path="/" element={<Home products={products} toggleCart={toggleCart} toggleFavorite={toggleFavorite} isInCart={isInCart} isFav={isFav} isLoggedIn={isLoggedIn}/>} />
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn}/>} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart cart={cart} RemoveFromCartEvent={toggleCart} RemoveFromFavoriteEvent={toggleFavorite} increaseQty={increaseQty} totalPrice={totalPrice} decreaseQty={decreaseQty} favorites={favorites}/> } />
      </Routes>
    </>
  )
}

export default App
