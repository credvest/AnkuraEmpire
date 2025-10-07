import React from "react";
import "./Navbar.css";
import phoneIcon from "../../assets/images/callIcon.svg";
const Navbar = () => {
    return (
        <nav className="navbar">
            <a href="tel:+911234567890" className="phone-link">
                <img src={phoneIcon} alt="Call" className="phone-icon" />
                <p className="phonenum"> +91 9036180731</p>
            </a>
        </nav>
    );
};

export default Navbar;
