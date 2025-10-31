import React, { useState } from "react";
import "./Footer.css";
import BackgroundImage from "../../assets/images/foobg.png";
import LeftImage from "../../assets/images/ankuLogo.png";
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
        const { name, email, contact } = formData;

        // Trim inputs
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedContact = contact.trim();

        // Validation patterns
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const contactPattern = /^[0-9]{10}$/;

        let errorMessage = "";

        if (!trimmedName || !trimmedEmail || !trimmedContact) {
            errorMessage = "Please fill all required fields.";
        } else if (!emailPattern.test(trimmedEmail)) {
            errorMessage = "Please enter a valid email address.";
        } else if (!contactPattern.test(trimmedContact)) {
            errorMessage = "Please enter a valid 10-digit contact number.";
        }

        if (errorMessage) {
            alert(errorMessage);
            return;
        }

        // ✅ Valid input, log values
        console.log("Name:", trimmedName);
        console.log("Email:", trimmedEmail);
        console.log("Contact:", trimmedContact);
        alert("Form submitted successfully!");

        // ✅ Reset form fields
        setFormData({
            name: "",
            email: "",
            contact: "",
        });
    };

    return (
        <div
            className="footer-container"
            style={{ backgroundImage: `url(${BackgroundImage})` }}
        >
            <div className="footer-content">
                {/* Left Side */}
                <div className="footer-left">
                    <img
                        src={LeftImage}
                        alt="Left"
                        className="empire living icon"
                    />
                    <p className="foopara1">Contact us to begin </p>
                    <p className="margin-bottom-large">
                        your journey to iconic living.
                    </p>

                    <h3 className="fooAdd">Address</h3>
                    <p className="foopara2">
                        Ankuraa Empire Living, Vijayanagara,
                    </p>
                    <p className="foopara2">Immadihalli Main Rd, Whitefield,</p>
                    <p className="foopara2">Bengaluru, Karnataka 560067</p>

                    <div className="phone-section">
                        <h3 className="fooAdd2">Contact Us</h3>
                        <a href="tel:+917259351279" className="phone-number">
                            +91 7259351279
                        </a>
                    </div>
                    <div className="email-section">
                        <h3 className="fooAdd3">Email</h3>
                        <a
                            href="mailto:contact@ankuraagroup.com"
                            className="phone-number"
                        >
                            contact@ankuraagroup.com
                        </a>
                    </div>
                    <div className="bottom-icon-section1">
                        <img
                            src={IconImage}
                            alt="Icon"
                            className="bottom-icon"
                        />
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
                            maxLength="10"
                            required
                        />

                        <div className="submit-section">
                            <button type="submit">Submit</button>
                            <div className="icons">
                                <a
                                    href="https://www.instagram.com/empireliving_by_ankuraa?igsh=NzJvNGF2MDN2dWp2="
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <img src={InstaIcon} alt="Instagram icon" />
                                </a>
                                <a
                                    href="https://www.facebook.com/share/168Xd7kVAV/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <img
                                        src={FacebookIcon}
                                        alt="Facebook icon"
                                    />
                                </a>
                            </div>
                        </div>
                    </form>

                    <div className="bottom-icon-section">
                        <img
                            src={IconImage}
                            alt="ankuraa group icon"
                            className="bottom-icon"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
