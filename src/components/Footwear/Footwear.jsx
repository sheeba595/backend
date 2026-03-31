import "./Footwear.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaCircle } from "react-icons/fa";
import { addToCart } from "../../cartUtils";

function Footwear() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;
  const [filters, setFilters] = useState({});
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
      .then((data) => {
        // Filter only footwear subcategories (32-37)
        const footwear = data.filter(
          (product) => product.subcategory >= 32 && product.subcategory <= 37
        );
        setProducts(footwear);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleFilterChange = (type, value) => {
    setFilters((prev) => {
      const values = prev[type] || [];
      const newValues = values.includes(value)
        ? values.filter((v) => v !== value)
        : [...values, value];
      return { ...prev, [type]: newValues };
    });
  };

  // Apply filters
  const filteredProducts = products.filter((item) => {
    for (const key in filters) {
      if (filters[key].length > 0) {
        if (key === "price") {
          const priceMatch = filters[key].some((range) => {
            const [min, max] = range.split("-").map(Number);
            return item.price >= min && item.price <= max;
          });
          if (!priceMatch) return false;
        } else if (key === "discount") {
          const discountMatch = filters[key].some((range) => {
            const [min, max] = range.split("-").map(Number);
            return item.discount >= min && item.discount <= max;
          });
          if (!discountMatch) return false;
        } else if (!filters[key].includes(item[key])) return false;
      }
    }
    return true;
  });

  // Pagination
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
  for (let i = startPage; i <= endPage; i++) pageNumbers.push(i);

  return (
    <>
      <br />
      <br />
      {showMsg && <div className="toast-msg">Added to Cart ✅</div>}
      <div className="links">
        <Link className="black" to="/">
          Home
        </Link>
        <Link className="normal" to="/footwear">
          /Footwear
        </Link>
      </div>

      <div className="heading">
        <h4 id="baby">Footwear</h4>
        <div className="sort-info">
          <h4 id="sort">Sort By</h4>
          <div className="new-arrivals">
            <select>
              <option value="">New Arrivals</option>
              <option value="">Top Selling</option>
              <option value="">Price(low to high)</option>
              <option value="">Price(high to low)</option>
              <option value="">Offers</option>
            </select>
          </div>
        </div>
      </div>

      <div className="baby-fashion-container">
        {/* Filters */}
        <div className="filter-container">
          <h5>Filter</h5>

          <p>
            <strong>Gender</strong>
          </p>
          <input
            type="checkbox"
            id="gender-boy"
            value="boy"
            onChange={(e) => handleFilterChange("gender", e.target.value)}
          />{" "}
          <label htmlFor="gender-boy">Boy</label>{" "}
          <br />
          <input
            type="checkbox"
            id="gender-girl"
            value="girl"
            onChange={(e) => handleFilterChange("gender", e.target.value)}
          />{" "}
          <label htmlFor="gender-girl">Girl</label>
          <br />

          <p>
            <strong>Age Group</strong>
          </p>
          <input
            type="checkbox"
            id="age-0-6"
            value="0-6"
            onChange={(e) => handleFilterChange("age", e.target.value)}
          />{" "}
          <label htmlFor="age-0-6">0-6 months</label>
          <br />
          <input
            type="checkbox"
            id="age-kids"
            value="kids"
            onChange={(e) => handleFilterChange("age", e.target.value)}
          />{" "}
          <label htmlFor="age-kids">Kids</label>
          <br />

          <p>
            <strong>Brands</strong>
          </p>
          <div className="scroll-box">
            {["PlayFun", "TinyTots", "LittleStars", "SoftNest"].map(
              (brand) => (
                <div key={brand}>
                  <input
                    type="checkbox"
                    value={brand}
                    onChange={(e) => handleFilterChange("brand", e.target.value)}
                  />{" "}
                  <label>{brand}</label>
                  <br />
                </div>
              )
            )}
          </div>

          <p>
            <strong>Price</strong>
          </p>
          <input
            type="checkbox"
            id="price-0-250"
            value="0-250"
            onChange={(e) => handleFilterChange("price", e.target.value)}
          />
          <label htmlFor="price-0-250">₹0-250</label>
          <br />
          <input
            type="checkbox"
            id="price-250-1000"
            value="250-1000"
            onChange={(e) => handleFilterChange("price", e.target.value)}
          />
          <label htmlFor="price-250-1000">₹250-1000</label>
          <br />
          <input
            type="checkbox"
            id="price-1000-3000"
            value="1000-3000"
            onChange={(e) => handleFilterChange("price", e.target.value)}
          />
          <label htmlFor="price-1000-3000">₹1000-3000</label>
          <br />

          <p>
            <strong>Discount</strong>
          </p>
          <input
            type="checkbox"
            id="discount-0-10"
            value="0-10"
            onChange={(e) => handleFilterChange("discount", e.target.value)}
          />
          <label htmlFor="discount-0-10">0%-10%</label>
          <br />
          <input
            type="checkbox"
            id="discount-10-20"
            value="10-20"
            onChange={(e) => handleFilterChange("discount", e.target.value)}
          />
          <label htmlFor="discount-10-20">10%-20%</label>
          <br />
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {currentProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            currentProducts.map((item, index) => (
              <div className="product-card" key={index}>
                <img
                  src={item.image || "/placeholder.jpg"}
                  alt={item.name || "Product"}
                  className="pro-img"
                />
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>
                <p>Brand: {item.brand}</p>
                <p>Age: {item.age}</p>
                <p>Gender: {item.gender || "Unisex"}</p>
                <p>
                  Color: <img src="/images/color.png" alt="color-img" id="color-img" />
                </p>

                <div className="buttons">
                  <button className="buy">Buy Now</button>
                  <button className="add-to-cart"  onClick={() => addToCart(item)}>Add to Cart</button>
                </div>
              </div>
            ))
          )}
        </div>

       
      </div>
       {/* Pagination */}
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

export default Footwear;