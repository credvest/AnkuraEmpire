import React from "react";
import "./Navbar.css";
import phoneIcon from "../../assets/images/callIcon.svg";
const Navbar = () => {
    return (
        <nav className="navbar">
            <a href="tel:+917259351279" className="phone-link">
                <img src={phoneIcon} alt="call icon" className="phone-icon" />
                <p className="phonenum"> +91 7259351279</p>
            </a>
        </nav>
    );
};

export default Navbar;
