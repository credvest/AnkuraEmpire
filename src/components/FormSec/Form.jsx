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
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     const { name, email, contact } = formData;

    //     // Validation
    //     if (!name.trim()) {
    //         alert("Please enter your name");
    //         return;
    //     }

    //     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    //     if (!emailPattern.test(email)) {
    //         alert("Please enter a valid email address");
    //         return;
    //     }

    //     const contactPattern = /^[0-9]{10}$/;
    //     if (!contactPattern.test(contact)) {
    //         alert("Please enter a valid 10-digit contact number");
    //         return;
    //     }

    //     setIsSubmitting(true);

    //     try {
    //         // ✅ Get UTM params if available
    //         const urlParams = new URLSearchParams(window.location.search);
    //         const utmSource = urlParams.get("utm_source") || "Website";
    //         const utmMedium = urlParams.get("utm_medium") || "Website";

    //         // ✅ Salesforce endpoint
    //         const url = new URL(
    //             "https://credvestindiapriavtelimited.my.salesforce-sites.com/ld/leadToSf"
    //         );

    //         // ✅ Append form data as query params
    //         url.searchParams.append("lastName", name);
    //         url.searchParams.append("email", email);
    //         url.searchParams.append("mobile", contact);
    //         url.searchParams.append("project", "Ankuraa Empire Living");
    //         url.searchParams.append("source", utmSource);
    //         url.searchParams.append("subsource", utmMedium);

    //         // ✅ Send data to Salesforce
    //         await fetch(url, {
    //             method: "POST",
    //             mode: "no-cors",
    //         });

    //         console.log("✅ Data sent to Salesforce:", {
    //             name,
    //             email,
    //             contact,
    //             utmSource,
    //             utmMedium,
    //         });

    //         alert("Form submitted successfully!");
    //         setFormData({ name: "", email: "", contact: "" });
    //     } catch (error) {
    //         console.error("❌ Error sending data to Salesforce:", error);
    //         alert("Failed to submit form. Please try again.");
    //     }

    //     setIsSubmitting(false);
    // };


    const handleSubmit = async (e) => {
  e.preventDefault();
  const { name, email, contact } = formData;

  // Validation
  if (!name.trim()) {
    alert("Please enter your name");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address");
    return;
  }

  const contactPattern = /^[0-9]{10}$/;
  if (!contactPattern.test(contact)) {
    alert("Please enter a valid 10-digit contact number");
    return;
  }

  setIsSubmitting(true);

  try {
    // UTM params
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source") || "Website";
    const utmMedium = params.get("utm_medium") || "Website";

    // 🔒 Fixed Ankuraa values
    const PROJECT_NAME = "Ankuraa Pristine Park";
    const SRD = "6967a9a3e1148788575f0220";

    const url = new URL("https://app.sell.do/api/leads/create");

    // API key
    url.searchParams.append(
      "api_key",
      "ceb5eccd14485c6a8dd1d5c6e09601b8"
    );

    // Lead details
    url.searchParams.append("sell_do[form][lead][name]", name.trim());
    url.searchParams.append("sell_do[form][lead][email]", email.trim());
    url.searchParams.append("sell_do[form][lead][phone]", contact.trim());

    // ✅ THIS binds Ankuraa project correctly
    url.searchParams.append("sell_do[campaign][srd]", SRD);

    // Optional note (safe fallback / reporting)
    url.searchParams.append(
      "sell_do[form][note][content]",
      `Project: ${PROJECT_NAME} | Source: ${utmSource} | Medium: ${utmMedium}`
    );

    await fetch(url.toString(), {
      method: "POST",
      mode: "no-cors",
    });

    alert("Form submitted successfully!");
    setFormData({ name: "", email: "", contact: "" });

  } catch (error) {
    console.error("Sell.do error:", error);
    alert("Failed to submit form. Please try again.");
  }

  setIsSubmitting(false);
};


    return (
        <div className="form-container">
            <div className="form-content">
                {/* Left Side */}
                <div className="left-side">
                    <div className="left-div white-text">
                        <p className="form-para1">Welcome to</p>
                        <p className="form-para2">PRISTINE PARK</p>
                        <p className="form-para1">
                            New York-Inspired Condominium-Style Living in
                            Whitefield
                        </p>
                    </div>

                    <div className="left-div orange-text">
                        <p className="form-para3">3 & 3.5 BHK</p>
                        <p className="form-para4">
                            limited edition new York style residences
                        </p>
                        <p className="form-para5">
                            starting @ ₹1.75 Cr* at Hope Farm.
                        </p>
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
                            <button
                                type="submit"
                                className="submit-btn"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Submitting..." : "Submit"}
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
