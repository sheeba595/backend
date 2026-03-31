import "./Mom.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaCircle } from "react-icons/fa";
import { addToCart } from "../../cartUtils";

function Mom() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  useEffect(() => {
    fetch("https://sheeeeba.pythonanywhere.com/api/products/")
      .then((res) => res.json())
      .then((data) => {

        // ✅ FILTER MOM & BABY CARE (subcategory 38 to 48)
        const momProducts = data.filter(
          (product) => product.subcategory >= 38 && product.subcategory <= 48
        );

        // ✅ REMOVE DUPLICATES
        const uniqueProducts = Array.from(
          new Map(momProducts.map(item => [item.id, item])).values()
        );

        console.log("Mom Products:", uniqueProducts);
        setProducts(uniqueProducts);
      })
      .catch((err) => console.error(err));
  }, []);

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(products.length / productsPerPage);

  const pagesPerGroup = 4;
  const currentGroup = Math.ceil(currentPage / pagesPerGroup);
  const startPage = (currentGroup - 1) * pagesPerGroup + 1;
  const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages);

  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) pageNumbers.push(i);

  return (
    <>
      <br /><br />

      <div className="links">
        <Link className="black" to="/">Home</Link>
        <Link className="normal" to="/mom">/Mom & Baby Care</Link>
      </div>

      <div className="heading">
        <h4 id="baby">Mom & Baby Care</h4>

        <div className="sort-info">
          <h4 id="sort">Sort By</h4>
          <div className="new-arrivals">
            <select>
              <option>New Arrivals</option>
              <option>Top Selling</option>
              <option>Price (Low to High)</option>
              <option>Price (High to Low)</option>
              <option>Offers</option>
            </select>
          </div>
        </div>
      </div>

      <div className="baby-fashion-container">

        {/* FILTERS */}
        <div className="filter-container">
          <h5>Filter</h5>

          

         

          <p><strong>Brands</strong></p>
          <div className="scroll-box">
            <input type="checkbox" value="BabyEase" /> <label htmlFor="">MomStyle</label> <br />
            <input type="checkbox" value="MomCare" /> <label htmlFor="">SoftNest</label> <br />
            <input type="checkbox" value="ComfyBaby" /> <label htmlFor="`">BathEase</label> <br />
           
            <input type="checkbox" value="MomComfort"/> <label htmlFor="">MomComfort</label> <br/>
             <input type="checkbox" id="brand-babyhug"value="DollWorld"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>DollWorld</label><br />
    <input type="checkbox" id="brand-babyoye" value="FunTracks"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>FunTracks</label><br />
    <input type="checkbox" id="brand-carters" value="MindPlay"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>MindPlay</label><br />
    <input type="checkbox" id="brand-dapperdudes" value="HeroKids"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>HeroKids</label><br />
  <input type="checkbox" id="brand-babyhug"value="DollWorld"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>DollWorld</label><br />
    <input type="checkbox" id="brand-babyoye" value="FunTracks"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>FunTracks</label><br />
    <input type="checkbox" id="brand-carters" value="MindPlay"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>MindPlay</label><br />
    <input type="checkbox" id="brand-dapperdudes" value="HeroKids"onChange={(e) => handleFilterChange("brand", e.target.value)}/> <label>HeroKids</label><br />
  <input type="checkbox" value="PreggyCare" /> <label htmlFor="">CarePlus</label> <br /> <input type="checkbox" value="PreggyCare" /> <label htmlFor="">CarePlus</label> <br />
          </div>

 
        </div>

        {/* PRODUCTS */}
     <div className="products-grid1">
  {currentProducts.length === 0 ? (
    <p>No products found.</p>
  ) : (
    currentProducts.map((item, index) => {
      console.log("IMAGE PATH:", item.image); // ✅ valid here

      return (
        <div className="product-card" key={index}>
          <img
            src={item.image}
            alt={item.name}
            className="pro-img"
          />

          <h3>{item.name}</h3>
          <p>Price: ₹{item.price}</p>
          <p>Brand: {item.brand}</p>

        <div className="buttons">
                  <button className="buy">Buy Now</button>
                  <button className="add-to-cart"  onClick={() => addToCart(item)}>Add to Cart</button>
                </div>
        </div>
      );
    })
  )}
</div>

      </div>

      {/* PAGINATION */}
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
    </>
  );
}

export default Mom;