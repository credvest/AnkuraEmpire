import React from "react";
import "./Last.css";
import { Link } from "react-router-dom";

const Last = () => {
    return (
        <div className="last-main-container">
            <div className="last-left">
                © 2025 Credvest India Private Limited. All rights reserved.
            </div>
            <div className="last-right">
                <Link to="/privacy-policy">Privacy Policy</Link>
                <Link to="/cookies-policy">Cookie Policy</Link>
                <Link to="/users-policy">Terms & Conditions</Link>
            </div>
        </div>
    );
};

export default Last;
