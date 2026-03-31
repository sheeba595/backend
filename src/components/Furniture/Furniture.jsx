import "./Furniture.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { addToCart } from "../../cartUtils";

function Furniture() {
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
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  // ✅ FETCH DATA
  useEffect(() => {
     fetch("https://sheeeeba.pythonanywhere.com/api/products/")
      .then((res) => res.json())
      .then((data) => {
        const furnitureProducts = data.filter(
          (p) => p.subcategory >= 49 && p.subcategory <= 60
        );
        setAllProducts(furnitureProducts);
        setFilteredProducts(furnitureProducts);
      });
  }, []);

  // ✅ HANDLE CHECKBOX
  const handleCheckbox = (value, state, setState) => {
    if (state.includes(value)) {
      setState(state.filter((v) => v !== value));
    } else {
      setState([...state, value]);
    }
  };

  // ✅ FILTER LOGIC
  useEffect(() => {
    let temp = [...allProducts];

    // BRAND FILTER
    if (selectedBrands.length > 0) {
      temp = temp.filter((p) => selectedBrands.includes(p.brand));
    }

    // TYPE FILTER (subcategory)
    if (selectedTypes.length > 0) {
      temp = temp.filter((p) => selectedTypes.includes(p.subcategory));
    }

    // PRICE FILTER
    if (selectedPrices.length > 0) {
      temp = temp.filter((p) => {
        return selectedPrices.some((range) => {
          if (range === "0-1000") return p.price <= 1000;
          if (range === "1000-3000") return p.price > 1000 && p.price <= 3000;
          if (range === "3000+") return p.price > 3000;
        });
      });
    }

    setFilteredProducts(temp);
    setCurrentPage(1); // reset page
  }, [selectedBrands, selectedTypes, selectedPrices, allProducts]);

  // ✅ PAGINATION
  const indexOfLast = currentPage * productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfLast - productsPerPage,
    indexOfLast
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <>

    <br /><br />
    {showMsg && <div className="toast-msg">Added to Cart ✅</div>}
     <div className="links">
        <Link className="black" to="/">Home</Link>
        <Link  className="normal"  to="/furniture">/Furniture</Link>
     </div>
  <div className="heading">
        <h4 id="baby">Furniture & Bedding</h4>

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

        {/* FILTER */}
        <div className="filter-container">
          <h5>Filter</h5>

          {/* TYPE */}
          <p><strong>Type</strong></p>

<label>
  <input type="checkbox"
    onChange={() => handleCheckbox(49, selectedTypes, setSelectedTypes)} />
  Bedding Sets
</label><br />

<label>
  <input type="checkbox"
    onChange={() => handleCheckbox(50, selectedTypes, setSelectedTypes)} />
  Cot Sheets
</label><br />

<label>
  <input type="checkbox"
    onChange={() => handleCheckbox(51, selectedTypes, setSelectedTypes)} />
  Mattress
</label><br />

<label>
  <input type="checkbox"
    onChange={() => handleCheckbox(53, selectedTypes, setSelectedTypes)} />
  Pillows
</label><br />


{/* BRAND */}
<p><strong>Brands</strong></p>

<label>
  <input type="checkbox"
    onChange={() => handleCheckbox("SoftNest", selectedBrands, setSelectedBrands)} />
  SoftNest
</label><br />

<label>
  <input type="checkbox"
    onChange={() => handleCheckbox("CarePlus", selectedBrands, setSelectedBrands)} />
  CarePlus
</label><br />

<label>
  <input type="checkbox"
    onChange={() => handleCheckbox("DreamCare", selectedBrands, setSelectedBrands)} />
  DreamCare
</label><br />

<label>
  <input type="checkbox"
    onChange={() => handleCheckbox("BabyHome", selectedBrands, setSelectedBrands)} />
  BabyHome
</label><br />


{/* PRICE */}
<p><strong>Price</strong></p>

<label>
  <input type="checkbox"
    onChange={() => handleCheckbox("0-1000", selectedPrices, setSelectedPrices)} />
  ₹0-1000
</label><br />

<label>
  <input type="checkbox"
    onChange={() => handleCheckbox("1000-3000", selectedPrices, setSelectedPrices)} />
  ₹1000-3000
</label><br />

<label>
  <input type="checkbox"
    onChange={() => handleCheckbox("3000+", selectedPrices, setSelectedPrices)} />
  ₹3000+
</label><br />
        </div>

        {/* PRODUCTS */}
        <div className="products-grid1">
          {currentProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            currentProducts.map((item) => (
              <div className="product-card" key={item.id}>
                <img src={item.image} alt={item.name} className="pro-img" />
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <p>{item.brand}</p>
                   <div className="buttons">
                  <button className="buy">Buy Now</button>
                  <button className="add-to-cart"  onClick={() => addToCart(item)}>Add to Cart</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* PAGINATION */}
      <div className="pagination">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={currentPage === i + 1 ? "active" : ""}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </>
  );
}

export default Furniture;