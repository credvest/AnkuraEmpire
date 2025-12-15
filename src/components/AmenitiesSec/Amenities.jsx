import React, { useState } from "react";
import "./Amenities.css";
import icon1 from "../../assets/images/Rooftop1.png";
import icon2 from "../../assets/images/State1.png";
import icon3 from "../../assets/images/Meditation1.png";
import icon4 from "../../assets/images/Social1.png";
import icon5 from "../../assets/images/Children1.png";
import buttonIcon from "../../assets/images/ArrIcon.svg";
import Popup from "../PopupSec/Popup"; // ✅ import Popup component

// damn damn
const Amenities = () => {
    const [showPopup, setShowPopup] = useState(false);

    const openPopup = () => setShowPopup(true);
    const closePopup = () => setShowPopup(false);

    return (
        <div className="amenities-container">
            {/* Top Heading Section */}
            <div className="heading-section">
                <div className="rect"></div>
                <div>
                    <h2 className="Amemainheading">
                        Indulge in a range of thoughtfully designed
                    </h2>
                    <h2 className="Amesubheading">
                        amenities that elevate everyday living
                    </h2>
                </div>
                <div className="rect"></div>
            </div>

            {/* Content Section */}
            <div className="content-section">
                {/* Row 1 - Three Boxes */}
                <div className="row row-top">
                    <div className="box1">
                        <img src={icon1} alt="rooftop icon" />
                        <p className="amepara">Rooftop</p>
                        <p className="amepara">Infinity Pool</p>
                    </div>
                    <div className="divider-vertical"></div>
                    <div className="box1">
                        <img src={icon2} alt="fitness icon" />
                        <p className="amepara">State-of-the-Art</p>
                        <p className="amepara">Fitness Center</p>
                    </div>
                    <div className="divider-vertical"></div>
                    <div className="box1">
                        <img src={icon3} alt="meditation icon" />
                        <p className="amepara">Meditation and</p>
                        <p className="amepara">Wellness Gardens</p>
                    </div>
                </div>

                {/* Divider */}
                <div className="divider"></div>

                {/* Row 2 - Two Boxes */}
                <div className="row row-bottom">
                    <div className="box1">
                        <img src={icon4} alt="social pavilions icon" />
                        <p className="amepara">Social Pavilions</p>
                        <p className="amepara">and Lounges</p>
                    </div>
                    <div className="divider-vertical"></div>
                    <div className="box1">
                        <img src={icon5} alt="play icon" />
                        <p className="amepara">Children’s</p>
                        <p className="amepara">Recreational Zones</p>
                    </div>
                </div>

                {/* Button */}
                <div className="button-container">
                    <button className="site-visit-btn" onClick={openPopup}>
                        Book My Site Visit
                        <img src={buttonIcon} alt="icon" className="btn-icon" />
                    </button>
                </div>
            </div>

            {/* ✅ Popup appears when button clicked */}
            <Popup visible={showPopup} onClose={closePopup} />
        </div>
    );
};

export default Amenities;
