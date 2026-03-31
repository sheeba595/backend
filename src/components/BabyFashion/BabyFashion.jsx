import { useEffect, useState } from "react";
import "./BabyFashion.css";
import { Link } from "react-router-dom";
import { FaCircle } from "react-icons/fa";
import { addToCart } from "../../cartUtils";

function BabyFashion() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  const [showMsg, setShowMsg] = useState(false);

useEffect(() => {
  const handleToast = () => {
    setShowMsg(true);

    setTimeout(() => {
      setShowMsg(false);
    }, 2000); // hide after 2 sec
  };

  window.addEventListener("cartAdded", handleToast);

  return () => {
    window.removeEventListener("cartAdded", handleToast);
  };
}, []);

  useEffect(() => {
    fetch("https://sheeeeba.pythonanywhere.com/api/products/")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);


  const [filters, setFilters] = useState({
  gender: [],
  age: [],
  brand: [],
  color: [],
  price: [],
  discount: []
});

 
const filteredProducts = products.filter((product) => {
  return (
    (filters.brand.length === 0 || filters.brand.includes(product.brand)) &&

    (filters.price.length === 0 ||
      filters.price.some((range) => {
        const [min, max] = range.split("-").map(Number);
        return Number(product.price) >= min && Number(product.price) <= max;
      }))
  );
});

const indexOfLastProduct = currentPage * productsPerPage;
const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

const currentProducts = filteredProducts.slice(
  indexOfFirstProduct,
  indexOfLastProduct
);

const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

const pagesPerGroup = 10;

const currentGroup = Math.ceil(currentPage / pagesPerGroup);

const startPage = (currentGroup - 1) * pagesPerGroup + 1;
const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages);

const pageNumbers = [];
for (let i = startPage; i <= endPage; i++) {
  pageNumbers.push(i);
}





const handleFilterChange = (category, value) => {
  setFilters((prev) => {
    const alreadySelected = prev[category].includes(value);

    return {
      ...prev,
      [category]: alreadySelected
        ? prev[category].filter((item) => item !== value) // remove
        : [...prev[category], value] // add
    };
  });
};

useEffect(() => {
  setCurrentPage(1);
}, [filters]);

  return (
    <>
    <br /><br />
    {showMsg && <div className="toast-msg">Added to Cart ✅</div>}
     <div className="links">
                <Link className="black" to="/">Home</Link>
                <Link className="normal" to="/baby-fashion">/Baby Fashion</Link>
            </div>
            
       <div className="heading">
        <h4 id="baby">Baby Fashion        </h4>
        <div className="sort-info">
          <h4 id="sort">Sort By</h4>
          <div className="new-arrivals">
            <select name="" id="">
              <option value="">New Arrivals</option>
              <option value="">Top Selling</option>
              <option value="">Price(low to high)</option>
              <option value="">Price(high to low)</option>
              <option value="">Offers</option>
            </select>
          </div>
        </div>
       </div>
       <br />
    <div className="baby-fashion-container">


  <div className="filter-container">
    <h5>Filter</h5>

    <p><strong>Gender</strong></p>
    <input type="checkbox" id="gender-boy" value="boy"  onChange={(e) => handleFilterChange("gender", e.target.value)} /> <label htmlFor="gender-boy">Boy</label> <br />
    <input type="checkbox" id="gender-girl" value="girl"  onChange={(e) => handleFilterChange("gender", e.target.value)} /> <label htmlFor="gender-girl">Girl</label> <br />

    <p><strong>Age Group</strong></p>
    <input type="checkbox" id="age-0-6" value="0-6"  /> <label htmlFor="age-0-6">0-6 months</label><br />
    <input type="checkbox" id="age-7-12" value="7-12" /> <label htmlFor="age-7-12">7-12 months</label><br />
    <input type="checkbox" id="age-kids" value="kids" /> <label htmlFor="age-kids">Kids</label><br />
    <input type="checkbox" id="age-adults" value="adults" /> <label htmlFor="age-adults">Adults</label><br />
  <p><strong>Brands</strong></p>
    <div className="scroll-box">
    <input type="checkbox" id="brand-tinytots" value="TinyTots" onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>TinyTots</label><br />
    <input type="checkbox" id="brand-littlestar"value="LittleStars"onChange={(e) => handleFilterChange("brand", e.target.value)} /> <label>LittleStar</label><br />
    <input type="checkbox" id="brand-kiddowear" value="KiddoWear" onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>KiddoWear</label><br />
    <input type="checkbox" id="brand-babycare" value="BabyCare"onChange={(e) => handleFilterChange("brand", e.target.value)} /> <label>BabyCare</label><br />
    <input type="checkbox" id="brand-softnest" value="SoftNest"onChange={(e) => handleFilterChange("brand", e.target.value)} /> <label>SoftNest</label><br />
    <input type="checkbox" id="brand-kookienest" value="KookieNest"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>KookieNest</label><br />
    <input type="checkbox" id="brand-babyhug"value="BabyHug"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>BabyHug</label><br />
    <input type="checkbox" id="brand-babyoye" value="BabyOye"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>BabyOye</label><br />
    <input type="checkbox" id="brand-carters" value="Carters"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>Carter's</label><br />
    <input type="checkbox" id="brand-dapperdudes" value="DapperDudes"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>Dapper Dudes</label><br />
  </div>

    <p><strong>Color</strong></p>
  <div className="scroll-box">
      <input type="checkbox" id="color-red" value="red"  onChange={(e) => handleFilterChange("color", e.target.value)}/> <label htmlFor="color-red"><FaCircle className="red"/> Red</label><br />
  <input type="checkbox" id="color-blue" value="blue"  onChange={(e) => handleFilterChange("color", e.target.value)} /> <label htmlFor="color-blue"><FaCircle className="blue"/> Blue</label><br />
    <input type="checkbox" id="color-multi" value="multi"  onChange={(e) => handleFilterChange("color", e.target.value)} /> <label htmlFor="color-multi"><FaCircle className="multi"/> Multi</label><br />
  <input type="checkbox" id="color-green" value="green"   onChange={(e) => handleFilterChange("color", e.target.value)}/> <label htmlFor="color-green"><FaCircle className="green"/> Green</label><br />
    <input type="checkbox" id="color-yellow" value="yellow"  onChange={(e) => handleFilterChange("color", e.target.value)} /> <label htmlFor="color-yellow"><FaCircle className="yellow"/> Yellow</label><br />
  <input type="checkbox" id="color-brown" value="brown"   onChange={(e) => handleFilterChange("color", e.target.value)}/> <label htmlFor="color-brown"><FaCircle className="brown"/> Brown</label><br />
    <input type="checkbox" id="color-pink" value="pink"  onChange={(e) => handleFilterChange("color", e.target.value)} /> <label htmlFor="color-pink"><FaCircle className="pink"/> Pink</label><br />
    <input type="checkbox" id="color-orange" value="orange"  onChange={(e) => handleFilterChange("color", e.target.value)}/> <label htmlFor="color-orange"><FaCircle className="orange"/> Orange</label><br />
  <input type="checkbox" id="color-violet" value="violet"  onChange={(e) => handleFilterChange("color", e.target.value)} /> <label htmlFor="color-violet"><FaCircle className="violet"/> Violet</label><br />
  <input type="checkbox" id="color-peach" value="peach"   onChange={(e) => handleFilterChange("color", e.target.value)}/> <label htmlFor="color-peach"><FaCircle className="peach"/> Peach</label><br />
  </div>

    <p><strong>Discount</strong></p>
  <input type="checkbox" id="discount-0-10" value="0-10" /><label htmlFor="discount-0-10">0% - 10%</label> <br /> 
  <input type="checkbox" id="discount-10-20" value="10-20" /><label htmlFor="discount-10-20">10% - 20%</label> <br /> 
  <input type="checkbox" id="discount-20-30" value="20-30" /><label htmlFor="discount-20-30">20% - 30%</label> <br /> 
    <input type="checkbox" id="discount-30-40" value="30-40" /><label htmlFor="discount-30-40">30% - 40%</label> <br /> 

    <p><strong>Price</strong></p>
  <input type="checkbox" id="price-0-250" value="0-250"  onChange={(e) => handleFilterChange("price", e.target.value)}/><label htmlFor="price-0-250">₹0-250</label> <br /> 
  <input type="checkbox" id="price-250-1000" value="250-1000" onChange={(e) => handleFilterChange("price", e.target.value)} /><label htmlFor="price-250-1000">₹250-1000</label> <br /> 
  <input type="checkbox" id="price-1000-3000" value="1000-3000" onChange={(e) => handleFilterChange("price", e.target.value)} /><label htmlFor="price-1000-3000">₹1000-3000</label> <br /> 
  <input type="checkbox" id="price-3000-5000" value="3000-5000"  onChange={(e) => handleFilterChange("price", e.target.value)}/><label htmlFor="price-3000-5000">₹3000-5000</label> <br /> 

    <p><strong>Curated Collection</strong></p>
    <input type="checkbox" id="trending-now" /> <label htmlFor="trending-now">Trending Now</label> <br /> 
    <input type="checkbox" id="fast-moving" /> <label htmlFor="fast-moving">Fast Moving</label> <br /> 
    <input type="checkbox" id="extra-warm" /> <label htmlFor="extra-warm">Extra Warm</label> <br /> 

    <p><strong>Premium</strong></p>
    <input type="checkbox" id="premium-products" /> <label htmlFor="premium-products">Show Premium Products</label>
  </div>
      
      <div className="products-grid">
    
        {currentProducts.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} className="pro-img" />
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>
            <p>Age: 0-12m , 3-4y,4-5</p>
            <p>Color: <img src="/images/color.png" alt="color-img" id="color-img" /></p>

            <p>Brand: {item.brand}</p>
            <div className="buttons">
              <button className="buy">
                Buy Now
              </button>
              <button className="add-to-cart"  onClick={() => addToCart(item)}>
          Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
     
    </div>
     <div className="pagination">
        {pageNumbers.map((number) => (
          <button
            key={number}
            onClick={() => setCurrentPage(number)}
            className={currentPage === number ? "active" : ""}
          >
            {number}
          </button>
        ))}
      </div>
      <br /><br />
    </>
  );
}

export default BabyFashion;