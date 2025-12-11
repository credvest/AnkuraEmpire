import React from "react";
import "./Hero.css";
import bgImage from "../../assets/images/hero1bg.webp";
import iconImage from "../../assets/images/Prilogo.png";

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

                <p className="hero-subtitle">LIMITED EDITION</p>
                <p className="hero-subtitle">LUXURY</p>
            </div>
        </div>
    );
};

export default Hero;
