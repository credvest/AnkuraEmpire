import React, { useState } from "react";
import "./Form.css";
import iconImage from "../../assets/images/locationIcon.svg";
import Popup from "../PopupSec/Popup";

const Form = () => {
    const [showPopup, setShowPopup] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        contact: "",
    });

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Handle submit with validation and Salesforce send
    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, contact } = formData;

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedContact = contact.trim();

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

        // ✅ Salesforce submission data
        const sfData = {
            name: trimmedName,
            email: trimmedEmail,
            phone: trimmedContact,
            project: "Ankura Empire Living",
            source: "Website",
            subSource: "Landing Page",
        };

        try {
            const response = await fetch(
                "https://credvestindiapriavtelimited.my.salesforce-sites.com/ld/leadToSf",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(sfData),
                }
            );

            if (response.ok) {
                alert("Form submitted successfully!");
                setFormData({ name: "", email: "", contact: "" });
            } else {
                alert("Something went wrong. Please try again later.");
            }
        } catch (error) {
            console.error("Salesforce submission error:", error);
            alert("Failed to connect. Please check your network.");
        }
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

                        <button
                            className="book-btn"
                            onClick={() => setShowPopup(true)}
                        >
                            Book my site visit
                        </button>
                    </div>
                </div>
            </div>

            {/* Popup */}
            <Popup visible={showPopup} onClose={() => setShowPopup(false)} />
        </div>
    );
};

export default Form;
