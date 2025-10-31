import React, { useState } from "react";
import "./Popup.css";
import logo from "../../assets/images/ankuLogo.png";

const Popup = ({ visible, onClose }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
    });

    if (!visible) return null;

    const handleOverlayClick = (e) => {
        if (e.target.className === "popup-overlay") onClose();
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, email, phone } = formData;

        // Name validation
        if (!name.trim()) {
            alert("Please enter your name");
            return;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address");
            return;
        }

        // Phone validation (10 digits only)
        const phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(phone)) {
            alert("Please enter a valid 10-digit phone number");
            return;
        }

        // Log values
        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Phone:", phone);

        alert("Form submitted successfully!");

        // Clear form fields
        setFormData({
            name: "",
            email: "",
            phone: "",
        });

        onClose();
    };

    return (
        <div className="popup-overlay" onClick={handleOverlayClick}>
            <div className="popup-container">
                <div className="popup-header">
                    <img src={logo} alt="Logo" className="popup-logo" />
                    <button className="popup-close" onClick={onClose}>
                        &times;
                    </button>
                </div>

                <form className="popup-form" onSubmit={handleSubmit}>
                    <input
                        name="name"
                        placeholder="Name*"
                        className="popup-input"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                    <input
                        name="email"
                        placeholder="Email*"
                        className="popup-input"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <input
                        name="phone"
                        placeholder="Phone*"
                        className="popup-input"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit" className="popup-submit">
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Popup;
