import React, { useState } from "react";
import "./Form.css";
import iconImage from "../../assets/images/locationIcon.svg";
import Popup from "../PopupSec/Popup"; // ✅ Import Popup

const Form = () => {
    const [showPopup, setShowPopup] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        contact: "",
    });

    // ✅ Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // ✅ Handle submit with validation
    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, email, contact } = formData;

        // Trim inputs
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedContact = contact.trim();

        // Validation rules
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

        // ✅ All validations passed
        const cleanedData = {
            name: trimmedName,
            email: trimmedEmail,
            contact: trimmedContact,
        };

        console.log("Form Data:", cleanedData);
        alert("Form submitted successfully!");

        // ✅ Reset form fields
        setFormData({
            name: "",
            email: "",
            contact: "",
        });
    };

    return (
        <div className="form-container">
            <div className="form-content">
                {/* Left Side */}
                <div className="left-side">
                    <div className="left-div white-text">
                        <p className="form-para1">Welcome to</p>
                        <p className="form-para2">EMPIRE LIVING</p>
                        <p className="form-para1">
                            New York-Inspired Condominium-Style Living in
                            Whitefield
                        </p>
                    </div>

                    <div className="left-div orange-text">
                        <p className="form-para3">
                            2.5, 3 & 3.5 BHK apartments
                        </p>
                        <p className="form-para4">
                            limited edition new York style residence
                        </p>
                        <p className="form-para5">starts @ ₹1.72 Cr*</p>
                    </div>

                    <div className="left-div icon-text">
                        <img
                            src={iconImage}
                            alt="location icon"
                            className="left-icon"
                        />
                        <p className="location-text">Whitefield</p>
                    </div>
                </div>

                {/* Right Side */}
                <div className="right-side">
                    <div className="form-top">Learn More</div>

                    <div className="form-inputs">
                        <form className="form-fields" onSubmit={handleSubmit}>
                            <input
                                type="text"
                                name="name"
                                placeholder="Name*"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email*"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="text"
                                name="contact"
                                placeholder="Contact*"
                                value={formData.contact}
                                onChange={handleChange}
                                maxLength="10"
                                required
                            />
                            <button type="submit" className="submit-btn">
                                Submit
                            </button>
                        </form>

                        <div className="line-with-box">
                            <div className="line"></div>
                            <div className="box">OR</div>
                            <div className="line"></div>
                        </div>

                        {/* Book site visit button */}
                        <button
                            className="book-btn"
                            onClick={() => setShowPopup(true)} // ✅ Open popup
                        >
                            Book my site visit
                        </button>
                    </div>
                </div>
            </div>

            {/* ✅ Popup appears when button is clicked */}
            <Popup visible={showPopup} onClose={() => setShowPopup(false)} />
        </div>
    );
};

export default Form;
