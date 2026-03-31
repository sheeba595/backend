import { useState } from "react";
import {Link,NavLink} from 'react-router-dom';
import "./Header.css";
import LoginModal from "../LoginModal/LoginModal";

function AllCategories() {
  return (
    <>
      
        <div className="mega-col">
         <h4>New Baby clothing</h4>
            <p>New born onesies & rompers</p>
<p>New born nightwear & sleepsuits</p>
<p>New born baby sets & suits</p>
<p>New born baby dresses & trocks</p>
<p>New born baby leggings & shorts</p>
<p>New born baby t-shirts</p>
<p>New born caps, gloves & mittens</p>
<p>New born inner wear</p>
<p>New born baby jackets</p>
<p>New born baby sweaters</p>
{/* ---------------- */}
<h4>Baby boys clothing</h4>
           <p>Baby boys t-shirts</p>
           <p>Baby boys shirts</p>

            <p>Baby boys jeans & trousers</p>
            <p>Baby boys shorts</p>
            <p>Baby boys innerwear & thermals</p>
            <p>Baby boys socks</p>
            <p>Baby boys sweat shirts & jackets</p>
            <p>Baby boys sweaters</p>
            <p>Baby boys swim wear</p>
            <p>Baby boys sets & suits</p>
{/* --------------- */}
            
          <h4>Baby girls clothing</h4>
<p>Baby girls tops & t-shirts</p>
<p>Baby girls dresses & frocks</p>
<p>Baby girls jeans & trousers</p>
<p>Baby girls leggings
</p>
<p>Baby girls shorts & skirts</p>
<p>Baby girls sets & suits</p>
<p>Baby girls socks</p>
<p>Baby girls swim wear</p>
<p>Baby girls sweat shirts & jackets</p>
<p>Baby girls sweaters</p>
      </div>

      <div className="mega-col">
        <h4>Baby Footwear</h4>
            <p>Baby Booties</p>
{/* --------- */}
            <h4>Kids Footwear</h4>
            <p>Kids casual shoes</p>
            <p>Sneakers & sports shoes</p>
            <p>Kids bellies</p>
            <p>Kids sandals</p>
            <p>Kids flip flops</p>
            {/* --------------- */}
            <h4>Fashion Accessories</h4>
            <p>
Kids bags</p>
            <p>Kids hair accessories</p>
            <p>Kids caps & gloves</p>
            <p>
Kids scarfs</p>
{/* --------- */}

            <h4>Baby hair care
</h4>
<p>Baby shampoo
</p>
<p>Baby conditioner</p>
<p>Baby hair oil</p>
{/* ------------- */}
<h4>Baby grooming</h4>
<p>Baby toothbrush &
baby toothpaste</p>
<p>Baby brush & comb</p>
<p>
Baby nail cutter &
scissors</p>
<p>Cotton buds & pleats</p>
{/* ---------------- */}
<h4>Diaper and toilet
training</h4>
<p>Diaper pants</p>
<p>Diaper & nappy
accessories</p>
<p>Baby potty seat & chair</p>

      </div>

      <div className="mega-col">
         <h4>Breast Feeding</h4>
            <p>Electric breast pump</p>
            <p>Manual breast pump</p>
            <p>Feeding shawls</p>
            <p>Breast pads & nipple shields</p>

{/* ---------------- */}
            <h4>Maternity Pillows</h4>
<p>Feeding Pillows</p>
<p>Pregnancy Pillows</p>
{/* -------------------- */}
            <h4>Maternity clothing</h4>
            <p>Maternity lingerie</p>
            <p>Maternity bottom wear</p>
            <p>Maternity tops</p>
            <p>Maternity dresses</p>
           <p>Stretch mark cream</p><p>Maternity pads
</p>
<p>Disposable maternity panties
</p><p>Maternity bed mats</p>
{/* ----------------- */}
            <h4>Diaper bags</h4>
            <p>Diaper bags</p>
{/* -------------------- */}
<h4>Bath accessories</h4>
<p>Baby bath tub</p>
<p>Baby bather & chair</p>
<p>Baby bath sponge & both caps</p>
<p>Bath stands & box</p>

<p>Baby quick dry sheet &
changing mats</p>
{/* ---------- */}
<h4>Blankets, quilts &
wraps</h4>
<p>Baby blankets</p>
<p>Swaddles</p>
<p>Baby quilts & comforters</p>
<p>Sleeping bags</p>
           
      </div>
      <div className="mega-col">
        


<h4>Baby feeding & Nursery
essentials</h4>
<p>Feeding bottles</p>
<p>Bibs & burp cloths</p>
<p>Muslins</p>
<p>Soothers & pacifiers</p>
<p>Teethers & nibblers</p>
<p>Baby food storage & milk
storages</p>
<p>Baby sippers & cups</p>
<p>Weaning plates & bowls</p>
<p>Kids water bottles & lunch box</p>
<p>Bottle warmer & sterilizer</p>
        {/* -------------------- */}
<h4>Baby Bedding</h4>
<p>Baby bedding sets</p>
<p>Baby cot sheets & crib
sheets</p>
<p>Baby mattress</p>
<p>Baby mosquito nets</p>
<p>Baby pillows</p>
<h4>Baby furniture &
storage</h4>
<p>Baby cots & cribs</p>
<p>Travel baby bed</p>

<p>Baby storage cabinets</p>
 
      </div>
      <div className="mega-col">
<h4>Baby skincare</h4>
<p>Baby body oll & baby
massage Oll</p>
<p>Baby body wash</p>
<p>Baby cream & boby
lotion</p>
<p>Baby diaper rash
cream</p>
<p>Baby powder</p>
<p>Baby wipes & tissues</p>
{/* ----------------- */}
<h4>Health & Safety</h4>
<p>Baby care equipments</p>
<p>Detergent & cleansers</p>
<p>Humidifiers & air purifiers</p>
<p>Mosquito repellants</p>
<p>Sanitisers & hand cleansing gels</p>
<p>Thermometer</p>

<h4>Baby Bedding</h4>
<p>Baby bedding sets</p>
<p>Baby cot sheets & crib
sheets</p>
<p>Baby mattress</p>
<p>Baby mosquito nets</p>
<p>Baby pillows</p>
{/* -------- */}
<h4>Baby furniture &
storage</h4>
<p>Baby cots & cribs</p>
<p>Travel baby bed</p>
<p>Baby storage cabinets</p>
      </div>
 
    </>
  );
}

function BabyFashion(){
  return(
    <>

      <div className="mega-col">
         <h4>New Baby clothing</h4>
            <p>New born onesies & rompers</p>
<p>New born nightwear & sleepsuits</p>
<p>New born baby sets & suits</p>
<p>New born baby dresses & trocks</p>
<p>New born baby leggings & shorts</p>
<p>New born baby t-shirts</p>
<p>New born caps, gloves & mittens</p>
<p>New born inner wear</p>
<p>New born baby jackets</p>
<p>New born baby sweaters</p>
{/* ---------------- */}


      </div>
      <div className="mega-col">
        <h4>Baby boys clothing</h4>
           <p>Baby boys t-shirts</p>
           <p>Baby boys shirts</p>

            <p>Baby boys jeans & trousers</p>
            <p>Baby boys shorts</p>
            <p>Baby boys innerwear & thermals</p>
            <p>Baby boys socks</p>
            <p>Baby boys sweat shirts & jackets</p>
            <p>Baby boys sweaters</p>
            <p>Baby boys swim wear</p>
            <p>Baby boys sets & suits</p>
{/* --------------- */}
      </div>
      <div className="mega-col">
                    
          <h4>Baby girls clothing</h4>
<p>Baby girls tops & t-shirts</p>
<p>Baby girls dresses & frocks</p>
<p>Baby girls jeans & trousers</p>
<p>Baby girls leggings
</p>
<p>Baby girls shorts & skirts</p>
<p>Baby girls sets & suits</p>
<p>Baby girls socks</p>
<p>Baby girls swim wear</p>
<p>Baby girls sweat shirts & jackets</p>
<p>Baby girls sweaters</p>
      </div>
    
    
    </>

  )
}

function Footwear(){
  return(
    <>
      <div className="mega-col">
            <h4>Baby Footwear</h4>
            <p>Baby Booties</p>
{/* --------- */}
      
       
      </div>
      <div className="mega-col">
              <h4>Kids Footwear</h4>
            <p>Kids casual shoes</p>
            <p>Sneakers & sports shoes</p>
            <p>Kids bellies</p>
            <p>Kids sandals</p>
            <p>Kids flip flops</p>
            {/* --------------- */}
      </div>
      <div className="mega-col">
             <h4>Fashion Accessories</h4>
            <p>
Kids bags</p>
            <p>Kids hair accessories</p>
            <p>Kids caps & gloves</p>
            <p>
Kids scarfs</p>
{/* --------- */}
      </div>
    
    </>
  )
}

function Mom(){
  return(
    <>
    
      <div className="mega-col">
          <h4>Breast Feeding</h4>
            <p>Electric breast pump</p>
            <p>Manual breast pump</p>
            <p>Feeding shawls</p>
            <p>Breast pads & nipple shields</p>

{/* ---------------- */}
            <h4>Maternity Pillows</h4>
<p>Feeding Pillows</p>
<p>Pregnancy Pillows</p>
{/* -------------------- */}
            <h4>Maternity clothing</h4>
            <p>Maternity lingerie</p>
            <p>Maternity bottom wear</p>
            <p>Maternity tops</p>
            <p>Maternity dresses</p>
           <p>Stretch mark cream</p><p>Maternity pads
</p>
<p>Disposable maternity panties
</p><p>Maternity bed mats</p>
{/* ----------------- */}
            <h4>Diaper bags</h4>
            <p>Diaper bags</p>
{/* -------------------- */}

           
      </div>
      <div className="mega-col">
        <h4>Bath accessories</h4>
<p>Baby bath tub</p>
<p>Baby bather & chair</p>
<p>Baby bath sponge & both caps</p>
<p>Bath stands & box</p>

<p>Baby quick dry sheet &
changing mats</p>
{/* ---------- */}
<h4>Blankets, quilts &
wraps</h4>
<p>Baby blankets</p>
<p>Swaddles</p>
<p>Baby quilts & comforters</p>
<p>Sleeping bags</p>
<h4>Health & Safety</h4>
<p>Baby care equipments</p>
<p>Detergent & cleansers</p>
<p>Humidifiers & air purifiers</p>
<p>Mosquito repellants</p>
<p>Sanitisers & hand cleansing gels</p>
<p>Thermometer</p>
      </div>
      <div className="mega-col">
                


<h4>Baby feeding & Nursery
essentials</h4>
<p>Feeding bottles</p>
<p>Bibs & burp cloths</p>
<p>Muslins</p>
<p>Soothers & pacifiers</p>
<p>Teethers & nibblers</p>
<p>Baby food storage & milk
storages</p>
<p>Baby sippers & cups</p>
<p>Weaning plates & bowls</p>
<p>Kids water bottles & lunch box</p>
<p>Bottle warmer & sterilizer</p>
      </div>
      <div className="mega-col">
            <h4>Baby hair care
</h4>
<p>Baby shampoo
</p>
<p>Baby conditioner</p>
<p>Baby hair oil</p>
{/* ------------- */}
<h4>Baby grooming</h4>
<p>Baby toothbrush &
baby toothpaste</p>
<p>Baby brush & comb</p>
<p>
Baby nail cutter &
scissors</p>
<p>Cotton buds & pleats</p>
{/* ---------------- */}
<h4>Diaper and toilet
training</h4>
<p>Diaper pants</p>
<p>Diaper & nappy
accessories</p>
<p>Baby potty seat & chair</p>
      </div>
    
    
    
    
    </>
  )
}

function Furniture(){
  return(
    <>

 
      <div className="mega-col">
        <h4>Baby Bedding</h4>
<p>Baby bedding sets</p>
<p>Baby cot sheets & crib
sheets</p>
<p>Baby mattress</p>
<p>Baby mosquito nets</p>
<p>Baby pillows</p>

      </div>
      <div className="mega-col">
        <h4>Baby furniture &
storage</h4>
<p>Baby cots & cribs</p>
<p>Travel baby bed</p>

<p>Baby storage cabinets</p>
      </div>
      <div className="mega-col">
        <h4>Blankets, quilts &
wraps</h4>
<p>Baby blankets</p>
<p>Swaddles</p>
<p>Baby quilts & comforters</p>
<p>Sleeping bags</p>
      </div>
    
    </>
  )
}






  function Header(){
    const [showLogin, setShowLogin] = useState(false);
  const [active, setActive] = useState(false);       // mic
  const [accountOpen, setAccountOpen] = useState(false); // account dropdown
  const [menuType, setMenuType] = useState(null);    // mega menu
  const [modalType, setModalType] = useState("login");


  
      return(
          <>
          <div className="animation-yellow">
              <p className="text text1">
      🥰 Autumn Winter 2025 is here. Dress your little one in soft, breathable fabrics for ultimate comfort and style.
    </p>

    <p className="text text2">
      🛒 Get Rs.250/- additional off on cart for value above Rs:2999 and above.
    </p>
          </div>
          <div className="index-header">
             <Link to="/"> <img src="/images/logo.png" alt="img-logo" className="img-logo" /></Link>
              <div className="index-search">
                  <i className="fa-solid fa-magnifying-glass"></i>
                  <input type="text" placeholder="Search here" />
              </div>
              <div className="index-mic-container">
        
        {/* Mic Icon */}
        <div 
          className={`index-mic ${active ? "active" : ""}`}
          onClick={() => setActive(!active)}
        >
          <i className="fa-solid fa-microphone"></i>
        </div>

        {/* Ask Box */}
        {active && (
          <div className="ask-box">
            <p>Ask here...</p>
          </div>
        )}

      </div>
             <div className="index-nav">
          <ul>
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "active-link" : ""
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "active-link" : ""
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? "active-link" : ""
                }
              >
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/forum"
                className={({ isActive }) =>
                  isActive ? "active-link" : ""
                }
              >
                Forum
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/parenting"
                className={({ isActive }) =>
                  isActive ? "active-link" : ""
                }
              >
                Parenting Classes
              </NavLink>
            </li>
            <li className="account"> 
              <div onClick={() => setAccountOpen(!accountOpen)} className="account-btn">
                 Account <i className="fa-solid fa-angle-down"></i> 
                 </div> {accountOpen && ( <div className="dropdown">
                  <div className="d" onClick={() => { setModalType("login"); setShowLogin(true); }}>Login</div>
<div className="d" onClick={() => { setModalType("register"); setShowLogin(true); }}>Register</div>
</div> )} 
                    </li> 
            
            <li> <NavLink to="/cart"> Cart <i className="fa-solid fa-cart-shopping"></i> </NavLink></li>
          </ul>
        </div>
 
          </div>
          
          

       <div className="mega-container">
           {/* ✅ THIS IS THE IMPORTANT PART */}
   
 {menuType && (
      <div className={`mega-menu ${menuType}`}>
        {menuType === "all" && <AllCategories />}
        {menuType === "baby" && <BabyFashion />}
        {menuType === "footwear" && <Footwear />}
        {menuType === "mom" && <Mom />}
        {menuType === "bed" && <Furniture />}
      </div>
    )}
    <div className="mega-header">
      <div className="mega-btn" onClick={() =>
    setMenuType(menuType === "all" ? null : "all")
  }>
        All Categories <i className="fa-solid fa-angle-down"></i>
      </div>

      <div className="mega-btn"onClick={() =>
    setMenuType(menuType === "baby" ? null : "baby")
  }>
      <NavLink to="/baby-fashion">  Baby Fashion</NavLink> <i className="fa-solid fa-angle-down"></i>
      </div>
  <div className="mega-btn">
    <NavLink to="/toys">Toys</NavLink>
  </div>
      <div className="mega-btn" onClick={() =>
    setMenuType(menuType === "footwear" ? null : "footwear")
  }>
       <NavLink to="/footwear"> Footwear & Accessories</NavLink> <i className="fa-solid fa-angle-down"></i>
      </div>

      <div className="mega-btn" onClick={() =>
    setMenuType(menuType === "mom" ? null : "mom")
  }>
     <NavLink to="/mom">   Mom & Baby Care</NavLink> <i className="fa-solid fa-angle-down"></i>
      </div>

      <div className="mega-btn" onClick={() =>
    setMenuType(menuType === "bed" ? null : "bed")
  }>
      <NavLink to="/furniture">  Furniture & Bedding </NavLink><i className="fa-solid fa-angle-down"></i>
      </div>
      <div className="mega-btn">
        <NavLink to="/rental" >Rental Services</NavLink>
      </div>
      <div className="mega-btn">
       <NavLink to="/offers"> Offers</NavLink>
      </div>
    </div>

   
  </div>


{showLogin && <LoginModal closeModal={() => setShowLogin(false)} type={modalType} />}

          
          </>
      )
  }

  export default Header;