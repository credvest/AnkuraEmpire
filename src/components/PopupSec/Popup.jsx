import React, { useState } from "react";
import "./Popup.css";
import logo from "../../assets/images/ankuLogo.png";

const Popup = ({ visible, onClose }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!visible) return null;

    const handleOverlayClick = (e) => {
        if (e.target.className === "popup-overlay") onClose();
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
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

        setIsSubmitting(true);

        try {
            // Get UTM params if available
            const urlParams = new URLSearchParams(window.location.search);
            const utmSource = urlParams.get("utm_source") || "Website";
            const utmMedium = urlParams.get("utm_medium") || "Website";

            // Salesforce endpoint
            const url = new URL(
                "https://credvestindiapriavtelimited.my.salesforce-sites.com/ld/leadToSf"
            );

            // Append form data
            url.searchParams.append("lastName", name);
            url.searchParams.append("email", email);
            url.searchParams.append("mobile", phone);
            url.searchParams.append("project", "Ankuraa Empire Living");
            url.searchParams.append("source", utmSource);
            url.searchParams.append("subsource", utmMedium);

            // Send data to Salesforce
            await fetch(url, {
                method: "POST",
                mode: "no-cors",
            });

            console.log("✅ Data sent to Salesforce:", {
                name,
                email,
                phone,
                utmSource,
                utmMedium,
            });

            alert("Form submitted successfully!");

            // Reset form
            setFormData({
                name: "",
                email: "",
                phone: "",
            });

            onClose();
        } catch (error) {
            console.error("❌ Error sending data to Salesforce:", error);
            alert("Failed to submit form. Please try again.");
        }

        setIsSubmitting(false);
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
                    <button
                        type="submit"
                        className="popup-submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Popup;
