import React, { useState, useEffect } from "react";
import "./Scroll.css";

import icon1 from "../../assets/images/call.svg";
import icon2 from "../../assets/images/whatsapp.svg";
import icon3 from "../../assets/images/enquire.svg";
import Popup from "../PopupSec/Popup";

const Scroll = () => {
    const [show, setShow] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setShow(true);
            } else {
                setShow(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!show) return null;

    return (
        <>
            <div className="scrollable-container">
                <div className="scrollable-item">
                    <a href="tel:+917259351279" className="call-link">
                        <img src={icon1} alt="call icon" />
                        <span className="call-txt">CALL</span>
                    </a>
                </div>

                <div className="scrollable-item">
                    <a
                        href="https://api.whatsapp.com/send?text=Hi, I want to know more about Prisitne Park Whitefield.!&phone=+91 7259351279"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="call-link"
                    >
                        <img src={icon2} alt="whatsapp icon" />
                        <span className="call-txt">WHATSAPP</span>
                    </a>
                </div>

                {/* ✅ Enquiry opens popup */}
                <div
                    className="scrollable-item"
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowPopup(true)}
                >
                    <img src={icon3} alt="enuiry icon" />
                    <span className="call-txt">ENQUIRY</span>
                </div>
            </div>

            {/* ✅ Popup */}
            <Popup visible={showPopup} onClose={() => setShowPopup(false)} />
        </>
    );
};

export default Scroll;
