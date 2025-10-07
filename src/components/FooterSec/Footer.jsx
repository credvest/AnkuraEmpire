import React, { useState } from "react";
import "./Footer.css";
import BackgroundImage from "../../assets/images/foobg.png";
import LeftImage from "../../assets/images/mainlogo.png";
import IconImage from "../../assets/images/ankuraGrp.png";
import InstaIcon from "../../assets/images/inst.svg";
import FacebookIcon from "../../assets/images/fb.svg";

const Footer = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        contact: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Name:", formData.name);
        console.log("Email:", formData.email);
        console.log("Contact:", formData.contact);
    };

    return (
        <div
            className="footer-container"
            style={{ backgroundImage: `url(${BackgroundImage})` }}
        >
            <div className="footer-content">
                {/* Left Side */}
                <div className="footer-left">
                    <img src={LeftImage} alt="Left" className="left-image" />
                    <p>First paragraph on left</p>
                    <p className="margin-bottom-large">
                        Second paragraph with margin bottom
                    </p>

                    <h3>Heading One</h3>
                    <p>Paragraph 1 under heading</p>
                    <p>Paragraph 2 under heading</p>
                    <p>Paragraph 3 under heading</p>

                    <div className="phone-section">
                        <h3>Contact Us</h3>
                        <a href="tel:+1234567890" className="phone-number">
                            +1 234 567 890
                        </a>
                    </div>
                </div>

                {/* Right Side */}
                <div className="footer-right">
                    <form className="footer-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="text"
                            name="contact"
                            placeholder="Contact Number"
                            value={formData.contact}
                            onChange={handleChange}
                            required
                        />

                        <div className="submit-section">
                            <button type="submit">Submit</button>
                            <div className="icons">
                                <img src={InstaIcon} alt="Instagram" />
                                <img src={FacebookIcon} alt="Facebook" />
                            </div>
                        </div>
                    </form>

                    <img src={IconImage} alt="Icon" className="bottom-icon" />
                </div>
            </div>
        </div>
    );
};

export default Footer;
