
import "./About.css"
import {Link} from "react-router-dom";
function About(){
    return(
        <>
        <br /><br />
        
        <div className="links">
            <Link className="black" to="/">Home/</Link>
            <Link className="normal"  to="/about">About</Link>
        </div>
        <h2 className="h-2">About Us</h2>
   <div className="about">
        <div className="about-box">
         <h2 className="h-1">
            Our Mission
        </h2>
        <p>"To empower parents by providing thoughtfully designed, safe, and sustainable baby essentials that
make childcare easier and more enjoyable for every family". "To be the go-to online store for parents
seeking reliable, expertly curated baby products, ensuring peace of mind with every purchase". "To
offer innovative, high-quality baby gear and apparel that promote infant comfort, safety, and healthy
development from day one"</p>

<h2 className="h-1">Our Vision</h2>
<p>"To create a world where every new parent has access to the best resources and products, fostering a
generation of healthy, happy, and thriving children". "To become the most beloved and trusted global
community for parents, known for our commitment to quality, innovation, and family well-being". "To
revolutionize the way families shop for baby products, setting the standard for sustainability,
transparency, and personalized support in the industry".</p>
       </div>

 <div className="row-card">
 
  <img src="/images/circle.jpg" alt="toy" className="row-img" />
   <div className="circle"></div>
</div>


   </div>
<br />
   <img src="/images/map.png" alt="map-img" className="map-img" />

   <br /><br />

        
        </>
    )
}

export default About;