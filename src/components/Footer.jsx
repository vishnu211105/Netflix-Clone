import "./Footer.css"
import { Link } from "react-router-dom";
import {FaFacebookF,FaInstagram,FaYoutube,} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Footer(){
    return(
    <footer className="footer">
        <div className="logo">NETFLIX</div>

        <div className="details">
            <h5>About</h5>
            <h5>Help Center</h5>
            <h5>Terms Of Use</h5>
            <h5>Contact Us</h5>
        </div>

        <div className="icons">
            <FaInstagram/>
            <FaFacebookF/>
            <FaXTwitter/>
            <FaYoutube/>


        </div>



    </footer>
    )
}

export default Footer;