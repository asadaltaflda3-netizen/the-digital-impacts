import React from "react";
import './navbar.css'
import img1 from '..//..//assets/images/image.png'
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <>
            <div className="con1">
                <nav>
                    <img src={img1} className="img1" />
                    <ul>
                        <li><Link to="/">HOME</Link></li>
                        <li><Link to="/services">SERVICES</Link></li>
                        <li><Link to="/aboutus">ABOUT US</Link></li>
                        <li><Link to="/portfolio">PORTFOLIO</Link></li>
                    </ul>
                    <button className="btn1">CONTACT US</button>
                </nav>
            </div>
        </>
    )
}
export default Navbar;