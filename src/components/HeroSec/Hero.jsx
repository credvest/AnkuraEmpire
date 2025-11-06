import React from "react";
import "./Hero.css";
import bgImage from "../../assets/images/hero1bg.png";
import iconImage from "../../assets/images/Pristine.png";

const Hero = () => {
    return (
        <div className="hero" style={{ backgroundImage: `url(${bgImage})` }}>
            <div className="hero-box hero-box1">
                <img
                    src={iconImage}
                    alt="empire logo icon"
                    className="hero-icon1"
                />
            </div>

            <div className="hero-box hero-box2">
                <p className="hero-title">Own the Unparalleled</p>
                <p className="hero-subtitle">
                    L I M I T E D  E D I T I O N  L U X U R Y
                </p>
            </div>
        </div>
    );
};

export default Hero;
