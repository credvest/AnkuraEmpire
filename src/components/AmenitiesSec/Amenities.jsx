import React from "react";
import "./Amenities.css";
import icon1 from "../../assets/images/Rooftop1.png";
import icon2 from "../../assets/images/State1.png";
import icon3 from "../../assets/images/Meditation1.png";
import icon4 from "../../assets/images/Social1.png";
import icon5 from "../../assets/images/Children1.png";
import buttonIcon from "../../assets/images/ArrIcon.svg";

const Amenities = () => {
    return (
        <div className="amenities-container">
            {/* Top Heading Section */}
            <div className="heading-section">
                <div className="rect"></div>
                <h2 className="main-heading">Our Amenities</h2>
                <div className="rect"></div>
            </div>

            {/* Content Section */}
            <div className="content-section">
                {/* Row 1 - Three Boxes */}
                <div className="row row-top">
                    <div className="box">
                        <img src={icon1} alt="icon1" />
                        <p>Box 1</p>
                    </div>
                    <div className="box">
                        <img src={icon2} alt="icon2" />
                        <p>Box 2</p>
                    </div>
                    <div className="box">
                        <img src={icon3} alt="icon3" />
                        <p>Box 3</p>
                    </div>
                </div>

                {/* Divider */}
                <div className="divider"></div>

                {/* Row 2 - Two Boxes Centered */}
                <div className="row row-bottom">
                    <div className="box">
                        <img src={icon4} alt="icon4" />
                        <p>Box 4</p>
                    </div>
                    <div className="box">
                        <img src={icon5} alt="icon5" />
                        <p>Box 5</p>
                    </div>
                </div>

                {/* Button */}
                <div className="button-container">
                    <button className="site-visit-btn">
                        <img src={buttonIcon} alt="icon" className="btn-icon" />
                        Book My Site Visit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Amenities;
