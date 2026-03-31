import { useState,useEffect } from "react";
import "./IndexHero.css"
 

function Banner() {
  return (
    <div className="banner">

      {/* LEFT IMAGES */}
      <div className="banner-images">
        <img src="/images/stroller-1.jpg" alt="stroller" className="stroller" />
        <img src="/images/stroller-2.jpg" alt="stroller" className="stroller" />
        <img src="/images/stroller-3.jpg" alt="stroller"  className="stroller"/>
      </div>

      {/* RIGHT CONTENT */}
      <div className="banner-content">
        <div className="offer">Flat 30% Off</div>
        <h2>New launch</h2>
        <p>Strollers, car seats & Much more</p>
        <button className="shop">Shop Now</button>
      </div>

      {/* RIGHT ARROW */}
      <div className="arrow">❯</div>

    </div>
  );
}

 function Banner2() {
  return (
    <div className="banner-1">
      <img src="/images/stroller-4.jpg" alt="cat-img"   className="bed-1" />

      <div className="img-barrier">
        <div className="content">
          <h2>
            Flat <span id="thirty">30%</span> Off
          </h2>
          <p>Baby beds & Accessories</p>
          <button className="shop">Shop Now</button>
        </div>
      </div>

      <img src="/images/stroller-5.jpg" alt="cat-img"  className="bed-2" />
    </div>
  );
}

function Banner3(){
  return(
    <>
    <h2 className="h-1">Top Selling</h2>
    <div className="banner-3">
      <div className="banner-3-img">
        <img src="/images/arr-8.webp" alt="sell-img" className="sell-img" /> <br />
        <div className="banner-box">
          <p>Cocoon Stroller Mosquito Net & Reversible Handle</p>
          <button className="shop">Shop Now</button>
        </div>
      </div>
       <div className="banner-3-img">
        <img src="/images/arr-6.webp" alt="sell-img" className="sell-img" />
        <div className="banner-box">
          <p>Comfy Ride Stroller with Reversible Handle</p>
          <button className="shop">Shop Now</button>
        </div>
      </div>
       <div className="banner-3-img">
        <img src="/images/shoes.webp" alt="sell-img" className="sell-img" />
        <div className="banner-box">
          <p>Cute Walk by BabyHug</p> <br />
          <button className="shop">Shop Now</button>
        </div>
      </div>
       <div className="banner-3-img">
        <img src="/images/bucket.webp" alt="sell-img" className="sell-img" />
        <div className="banner-box">
          <p>My Fun Dough Jumbo return Gift Set Hub</p>
          <button className="shop">Shop Now</button>
        </div>
      </div>
    </div>
    {/* next button with -> this symbol color black and white background with looking like a cirlce */}
    </>
  )

  
}
function Banner4(){
  return(
    <>
       <div className="banner-3">
      <div className="banner-3-img">
        <img src="/images/cycle-2.webp" alt="sell-img" className="sell-img" />
        <div className="banner-box">
          <p>Little Olive Kids Premium Tricycle</p>
          <button className="shop">Shop Now</button>
        </div>
      </div>
       <div className="banner-3-img">
        <img src="/images/cycle-1.webp" alt="sell-img" className="sell-img" />
        <div className="banner-box">
          <p>Babybee Blaze 4-in-1 Baby Tricycle for Kids</p>
          <button className="shop">Shop Now</button>
        </div>
      </div>
       <div className="banner-3-img">
        <img src="/images/cycle-4.webp" alt="sell-img" className="sell-img" />
        <div className="banner-box">
          <p>Expedition 3 in 1 Convertible Car Seat with Recliner</p>
          <button className="shop">Shop Now</button>
        </div>
      </div>
       <div className="banner-3-img">
        <img src="/images/cycle-3.png" alt="sell-img" className="sell-img" />
        <div className="banner-box">
          <p>Jack N Jill Grand Isofix Baby Car Seat</p>
          <button className="shop">Shop Now</button>
        </div>
      </div>
    </div>
        {/* next button with <- this symbol color black and white background with looking like a cirlce */}

    </>
  )
}
  
function IndexHero() {

  
  const slides = [
    <Banner key="1" />,
    <Banner2 key="2" />,
    <Banner key="3" />
  ];

  const [index, setIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

 const products = [
    { img: "/images/arr-8.webp", name: "Cocoon Stroller Mosquito Net & Reversible Handle" },
    { img: "/images/arr-6.webp", name: "Comfy Ride Stroller with Reversible Handle" },
    { img: "/images/shoes.webp", name: "Cute Walk by BabyHug" },
    { img: "/images/bucket.webp", name: "My Fun Dough Jumbo return Gift Set Hub" },
    { img: "/images/cycle-2.webp", name: "Little Olive Kids Premium Tricycle " },
    { img: "/images/cycle-1.webp", name: "Babybee Blaze 4-in-1 Baby Tricycle for Kids " },
    { img: "/images/cycle-4.webp", name: "Expedition 3 in 1 Convertible Car Seat with Recliner  " },
    { img: "/images/cycle-3.png", name: "Jack N Jill Grand Isofix Baby Car Seat" }
  ];
  
        
        
        

  const chunkSize = 4;

  const productSlides = [];
  for (let i = 0; i < products.length; i += chunkSize) {
    productSlides.push(products.slice(i, i + chunkSize));
  }

  const [productIndex, setProductIndex] = useState(0);


// Auto slide
useEffect(() => {
  const interval = setInterval(() => {
    setProductIndex((prev) => (prev + 1) % productSlides.length);
  }, 3000);

  return () => clearInterval(interval);
}, []);
  return (
 <>
 
    
        <div className="carousel-container">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`slide ${i === index ? "active" : ""}`}
        >
          {slide}
        </div>
      ))}
    </div>
    <br /><br />

    <h2 className="h-2">Categories</h2>
   <div className="index-categories">
      
 <div className="index-img">
       <img src="/images/boys.jpg" alt="cat-img" className="cate-img" />
       <p>Boys Fashion</p>
 </div>
<div className="index-img">
        <img src="/images/girls.jpg" alt="cat-img" className="cate-img"/>
        <p>Girls Fashion</p>
</div>
<div className="index-img">
        <img src="/images/shoes.webp" alt="cat-img" className="cate-img"/>
<p>Footwear</p>
</div>      
<div className="index-img">
  <img src="/images/stroller-5.jpg" alt="cat-img" className="cate-img"/>
  <p>Accessories</p>
</div>
<div className="index-img">
        <img src="/images/lego.jpg" alt="cat-img" className="cate-img"/>

<p>Toys</p>
</div>
    <div className="index-img">
        <img src="/images/stroller-4.jpg" alt="cat-img" className="cate-img"/>
        <p>Bed</p>
    </div>

    
    </div>
<br />

    <h2 className="h-1">New Arrivals</h2>
    <div className="arrivals">
      <div className="new-arrivals">
        <img src="/images/arr-1.webp" alt="arr-img"className="arr-img" />
        <p>Cotton Seersucker Frill Dress</p>
        <p className="grey">MRP:&#8377;2,099 </p>
        <button className="buy">
          Buy
        </button>
      </div>
      <div className="new-arrivals">
                <img src="/images/shoes.webp" alt="arr-img"className="arr-img" />
  <p>Cute Walk by Babyhug</p>
        <p className="grey">MRP:&#8377;956 </p>
          <button className="buy">
          Buy
        </button>
      </div>
      <div className="new-arrivals">
                <img src="/images/arr-3.webp" alt="arr-img"className="arr-img" />
  <p>Babyoye Disney</p>
        <p className="grey">MRP:&#8377;590 </p>
          <button className="buy">
          Buy
        </button>
      </div>
      <div className="new-arrivals">
                <img src="/images/arr-4.webp" alt="arr-img"className="arr-img" />
  <p>Bath Squeeze Toys</p>
        <p className="grey">MRP:&#8377;237 </p>
          <button className="buy">
          Buy
        </button>
      </div>
      <div className="new-arrivals">
                <img src="/images/arr-5.webp" alt="arr-img"className="arr-img" />
  <p>Advance Pant Style Diapers Extra Large (XL)</p>
        <p className="grey">MRP:&#8377;1,185 </p>
          <button className="buy">
          Buy
        </button>
      </div>
      <div className="new-arrivals">
                <img src="/images/arr-6.webp" alt="arr-img"className="arr-img" />
  <p>Comfy ride Stroller With Reversible Handle</p>
        <p className="grey">MRP:&#8377;3,180 </p>
          <button className="buy">
          Buy
        </button>
      </div>
      <div className="new-arrivals">
                <img src="/images/arr-7.webp" alt="arr-img"className="arr-img" />
  <p>Runway Cabin Stroller in Linen Fabric</p>
        <p className="grey">MRP:&#8377;9,730 </p>
          <button className="buy">
          Buy
        </button>
      </div>
      <div className="new-arrivals">
                <img src="/images/arr-8.webp" alt="arr-img"className="arr-img" />
  <p>Common Stroller Mosquito Net & Reversible Handle</p>
        <p className="grey">MRP:&#8377;3,190 </p>
          <button className="buy">
          Buy
        </button>
      </div>
    </div>
 <br /><br />

<div className="product-carousel">

  <h2 className="h-1">Top Selling</h2>

  {productSlides.map((group, i) => (
    <div
      key={i}
      className={`slide ${i === productIndex ? "active" : ""}`}
    >
      <div className="banner-3">
        {group.map((item, index) => (
          <div className="banner-3-img" key={index}>
            
            {/* ✅ FIXED */}
            <img src={item.img} className="sell-img" />

            <div className="banner-box">
              <p>{item.name}</p>   {/* ✅ FIXED */}
              <button className="shop">Shop Now</button>
            </div>

          </div>
        ))}
      </div>
    </div>
  ))}

  {/* LEFT BUTTON */}
  <button
    className="arrow-btn left"
    onClick={() =>
      setProductIndex(prev =>
        prev === 0 ? productSlides.length - 1 : prev - 1
      )
    }
  >
    ❮
  </button>

  {/* RIGHT BUTTON */}
  <button
    className="arrow-btn right"
    onClick={() =>
      setProductIndex(prev =>
        (prev + 1) % productSlides.length
      )
    }
  >
    ❯
  </button>

</div>
<br />

<div className="brands">
  <h2 className="h-2">Top Brands</h2> <br />
  <div className="brands-track">
    <img src="/images/b1.png" className="brand-img" />
    <img src="/images/b2.png" className="brand-img" />
    <img src="/images/b3.jpg" className="brand-img" />
    <img src="/images/b4.webp" className="brand-img" />
    <img src="/images/b5.jpg" className="brand-img" />

    {/* duplicate for seamless loop */}
    
    <img src="/images/b1.png" className="brand-img" />
    <img src="/images/b2.png" className="brand-img" />
    <img src="/images/b3.jpg" className="brand-img" />
    <img src="/images/b4.webp" className="brand-img" />
    <img src="/images/b5.jpg" className="brand-img" />
    <img src="/images/b1.png" className="brand-img" />
    <img src="/images/b2.png" className="brand-img" />
    <img src="/images/b3.jpg" className="brand-img" />
    <img src="/images/b4.webp" className="brand-img" />
    <img src="/images/b5.jpg" className="brand-img" />
    <img src="/images/b1.png" className="brand-img" />
    <img src="/images/b2.png" className="brand-img" />
    <img src="/images/b3.jpg" className="brand-img" />
    <img src="/images/b4.webp" className="brand-img" />
    <img src="/images/b5.jpg" className="brand-img" />
    <img src="/images/b1.png" className="brand-img" />
    <img src="/images/b2.png" className="brand-img" />
    <img src="/images/b3.jpg" className="brand-img" />
    <img src="/images/b4.webp" className="brand-img" />
    <img src="/images/b5.jpg" className="brand-img" />
    <img src="/images/b1.png" className="brand-img" />
    <img src="/images/b2.png" className="brand-img" />
    <img src="/images/b3.jpg" className="brand-img" />
    <img src="/images/b4.webp" className="brand-img" />
    <img src="/images/b5.jpg" className="brand-img" />
    <img src="/images/b1.png" className="brand-img" />
    <img src="/images/b2.png" className="brand-img" />
    <img src="/images/b3.jpg" className="brand-img" />
    <img src="/images/b4.webp" className="brand-img" />
    <img src="/images/b5.jpg" className="brand-img" />
  </div>
</div>


<div className="customer-reviews"> <br /><br />
<h2 className="h-2">Our Happy Customer</h2><br /><br /><br />
  <div className="review">
    <div className="review-card">
 
  <div className="avatar">
    <img src="/images/u1.jpg" alt="user" />
  </div>

  
  <h2>Bosky</h2>

  <div className="stars">
    ★ ★ ★ ★ ★
  </div>

  <p className="review-text">
    Very fast service and products are genuine.
    Definitely I am satisfied!
  </p>

  
  <div className="review-footer">
    <span>👎 0</span>
    <span>👍 5</span>
  </div>

</div>
<div className="review-card">


  <div className="avatar">
    <img src="/images/u5.jpg" alt="user" />
  </div>

 
  <h2>Tulip</h2>

  <div className="stars">
    ★ ★ ★ ★ ★
  </div>

  <p className="review-text">
    Very fast service and products are genuine.
    Definitely I am satisfied!
  </p>

 
  <div className="review-footer">
    <span>👎 0</span>
    <span>👍 5</span>
  </div>

</div>
<div className="review-card">


  <div className="avatar">
    <img src="/images/u2.jpg" alt="user" />
  </div>

 
  <h2>Deepa</h2>

  <div className="stars">
    ★ ★ ★ ★ ★
  </div>

  <p className="review-text">
    Very fast service and products are genuine.
    Definitely I am satisfied!
  </p>

 
  <div className="review-footer">
    <span>👎 0</span>
    <span>👍 5</span>
  </div>

</div>
<div className="review-card">


  <div className="avatar">
    <img src="/images/u4.png" alt="user" />
  </div>

 
  <h2>Moshin</h2>

  <div className="stars">
    ★ ★ ★ ★ ★
  </div>

  <p className="review-text">
    Very fast service and products are genuine.
    Definitely I am satisfied!
  </p>

 
  <div className="review-footer">
    <span>👎 0</span>
    <span>👍 5</span>
  </div>

</div>
  </div>
<br />
  <button className="more">
    View More
  </button>
</div>

<br /><br /><br />
 </>
   
  );
}

export default IndexHero;