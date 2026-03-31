
import "./Footer.css"
import { Link } from "react-router-dom";
function Footer(){

    return(
        <>
         <footer>
            <div className="footer-1">
                <ul>
                    <li><Link to="/"><img src="/images/logo.png" alt="footer-logo" className="footer-logo" /></Link></li>
                    <li>4th Street, Pallavaram, <br />Near Bus stand , <br />Madurai-234567</li>
                </ul>
            </div>
            <div className="footer-2">
                 
                <ul>
                    <li><strong>Top Categories</strong></li>
                    <li>Baby Fashion</li>
                    <li>Toys</li>
                    <li>Footwear & Accessories</li>
                    <li>Moms & Baby Care</li>
                    <li>Furniture & Bedding</li>
                    <li>Rental Services</li>
                </ul>
            </div>
            <div className="footer-2">
                <ul>
                    <li><strong>Customer Support</strong></li>
                    <li>Help & Contact Us</li>
                    <li>Delivery Information</li>
                    <li>Track your Order</li>
                    <li>Return & Exchange</li>
                    <li>Promotion Terms & Conditions</li>
                    <li>Terms & Conditions</li>
                </ul>
            </div>
            <div className="footer-2">
                <ul>
                    <li><strong>Userful Links</strong></li>
                    <li>Store finder</li>
                    <li>Sitemap</li>
                    <li>Fees & Payment policy</li>
                </ul>
            </div>
            <div className="footer-2">
                <ul>
                    <li><strong>About BabyZone</strong></li>
                    <li>Terms & Conditions</li>
                </ul>
            </div>
            <div className="footer-2">
                 <ul>
                    <li><strong>Social Media</strong></li>
                    <li className="icons">
                        <i className="fa-brands fa-facebook"></i>
                        <i className="fa-brands fa-instagram"></i>
                        <i className="fa-brands fa-twitter"></i>
                        <i className="fa-brands fa-youtube"></i>        
                    </li>
                 </ul>
            </div>
         </footer>

        </>
    )
}

export default Footer;