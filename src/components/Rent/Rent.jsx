import "./Rent.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { addToCart } from "../../cartUtils";

function Rent() {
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

        // 👉 Only products that have rent_price
        const rentalProducts = data.filter((p) => p.rent_price);

        setAllProducts(rentalProducts);
        setFilteredProducts(rentalProducts);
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

    // BRAND
    if (selectedBrands.length > 0) {
      temp = temp.filter((p) => selectedBrands.includes(p.brand));
    }

    // TYPE (subcategory)
    if (selectedTypes.length > 0) {
      temp = temp.filter((p) => selectedTypes.includes(p.subcategory));
    }

    // PRICE (based on rent_price)
    if (selectedPrices.length > 0) {
      temp = temp.filter((p) => {
        return selectedPrices.some((range) => {
          if (range === "0-200") return p.rent_price <= 200;
          if (range === "200-500") return p.rent_price > 200 && p.rent_price <= 500;
          if (range === "500+") return p.rent_price > 500;
        });
      });
    }

    setFilteredProducts(temp);
    setCurrentPage(1);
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
      {/* Breadcrumb */}
      <div className="links">
        <Link className="black" to="/">Home</Link>
        <Link className="normal" to="/rent">/Rent</Link>
      </div>

      {/* Heading */}
      <div className="heading">
        <h4>Rental Products</h4>
      </div>

      <div className="baby-fashion-container">

        {/* FILTER */}
        <div className="filter-container">

          <h5>Filter</h5>

          {/* TYPE */}
          <p><strong>Type</strong></p>

          <label>
            <input type="checkbox"
              onChange={() => handleCheckbox(54, selectedTypes, setSelectedTypes)} />
            Cots & Cribs
          </label><br />

          <label>
            <input type="checkbox"
              onChange={() => handleCheckbox(55, selectedTypes, setSelectedTypes)} />
            Travel Bed
          </label><br />

          <label>
            <input type="checkbox"
              onChange={() => handleCheckbox(51, selectedTypes, setSelectedTypes)} />
            Mattress
          </label><br />

          {/* BRAND */}
          <p><strong>Brands</strong></p>

          <label>
            <input type="checkbox"
              onChange={() => handleCheckbox("BabyHome", selectedBrands, setSelectedBrands)} />
            BabyHome
          </label><br />

          <label>
            <input type="checkbox"
              onChange={() => handleCheckbox("DreamCare", selectedBrands, setSelectedBrands)} />
            DreamCare
          </label><br />

          <label>
            <input type="checkbox"
              onChange={() => handleCheckbox("CarePlus", selectedBrands, setSelectedBrands)} />
            CarePlus
          </label><br />

          {/* PRICE */}
          <p><strong>Rent Price</strong></p>

          <label>
            <input type="checkbox"
              onChange={() => handleCheckbox("0-200", selectedPrices, setSelectedPrices)} />
            ₹0-200
          </label><br />

          <label>
            <input type="checkbox"
              onChange={() => handleCheckbox("200-500", selectedPrices, setSelectedPrices)} />
            ₹200-500
          </label><br />

          <label>
            <input type="checkbox"
              onChange={() => handleCheckbox("500+", selectedPrices, setSelectedPrices)} />
            ₹500+
          </label><br />

        </div>

        {/* PRODUCTS */}
        <div className="products-grid1">
          {currentProducts.length === 0 ? (
            <p>No rental products found.</p>
          ) : (
            currentProducts.map((item) => (
              <div className="product-card" key={item.id}>

                <img src={item.image} alt={item.name} className="pro-img" />

                <h3>{item.name}</h3>

                {/* ✅ RENT DISPLAY */}
                <p className="rent-price">
                  ₹{item.rent_price} / {item.duration}
                </p>

                <p>{item.brand}</p>

                <div className="buttons">
                  <button className="buy">Rent Now</button>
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

export default Rent;