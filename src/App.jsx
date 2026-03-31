import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import IndexHero from "./components/IndexHero/IndexHero";

import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Cart from "./components/Cart/Cart";
import Forum from "./components/Forum/Forum";
import Blog from "./components/Blogs/Blog";
import Parenting from "./components/Parenting/Parenting";
import BabyFashion from "./components/BabyFashion/BabyFashion";
import Toys from "./components/Toys/Toys";
import LoginModal from "./components/LoginModal/LoginModal"; // ✅ make sure exists
import Footwear from "./components/Footwear/Footwear";
import Mom from "./components/Mom/Mom"
import Furniture from "./components/Furniture/Furniture";
import Rent from "./components/Rent/Rent.jsx"
import Checkout  from "./components/Checkout/Checkout.jsx";
import { renderToPipeableStream } from "react-dom/server";

function App() {


  return (
    <BrowserRouter>   {/* ✅ EVERYTHING inside */}

      {/* ✅ Header (ONLY ONCE) */}
      <Header 
  
/>

     

      {/* ✅ Routes */}
      <Routes>
        <Route path="/" element={<>
         <IndexHero />
        </>} />

        <Route path="/baby-fashion" element={<BabyFashion/>}/>
        <Route path="/toys" element={<Toys/>}/>
        <Route path="/footwear" element={<Footwear/>}/>
        <Route path="mom" element={<Mom/>}/>
        <Route path="/about" element={<About />} />
<Route path="/furniture" element={<Furniture/>}/>
<Route path="/rental" element={<Rent/>}/>
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout/>}
        />
        <Route path="/forum" element={<Forum />} />
        <Route path="/blogs" element={<Blog />} />
        <Route path="/parenting" element={<Parenting />} />
      </Routes>

      {/* ✅ Footer */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;