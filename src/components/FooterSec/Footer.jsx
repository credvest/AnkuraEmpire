import React, { useState } from "react";
import "./Footer.css";
import BackgroundImage from "../../assets/images/foobg.webp";
import LeftImage from "../../assets/images/prilogo.png";
import IconImage from "../../assets/images/ankuraGrp.png";
import InstaIcon from "../../assets/images/inst.svg";
import FacebookIcon from "../../assets/images/fb.svg";

const Footer = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        contact: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     const { name, email, contact } = formData;

    //     // Trim inputs
    //     const trimmedName = name.trim();
    //     const trimmedEmail = email.trim();
    //     const trimmedContact = contact.trim();

    //     // Validation patterns
    //     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    //     const contactPattern = /^[0-9]{10}$/;

    //     let errorMessage = "";

    //     if (!trimmedName || !trimmedEmail || !trimmedContact) {
    //         errorMessage = "Please fill all required fields.";
    //     } else if (!emailPattern.test(trimmedEmail)) {
    //         errorMessage = "Please enter a valid email address.";
    //     } else if (!contactPattern.test(trimmedContact)) {
    //         errorMessage = "Please enter a valid 10-digit contact number.";
    //     }

    //     if (errorMessage) {
    //         alert(errorMessage);
    //         return;
    //     }

    //     setIsSubmitting(true);

    //     try {
    //         // Get UTM params from URL
    //         const urlParams = new URLSearchParams(window.location.search);
    //         const utmSource = urlParams.get("utm_source") || "Website";
    //         const utmMedium = urlParams.get("utm_medium") || "Website";

    //         // Salesforce endpoint
    //         const url = new URL(
    //             "https://credvestindiapriavtelimited.my.salesforce-sites.com/ld/leadToSf"
    //         );

    //         // Append data as query params
    //         url.searchParams.append("lastName", trimmedName);
    //         url.searchParams.append("email", trimmedEmail);
    //         url.searchParams.append("mobile", trimmedContact);
    //         url.searchParams.append("project", "Ankuraa Empire Living");
    //         url.searchParams.append("source", utmSource);
    //         url.searchParams.append("subsource", utmMedium);

    //         // Send to Salesforce
    //         await fetch(url, {
    //             method: "POST",
    //             mode: "no-cors",
    //         });

    //         console.log("✅ Data sent to Salesforce:", {
    //             name: trimmedName,
    //             email: trimmedEmail,
    //             contact: trimmedContact,
    //             utmSource,
    //             utmMedium,
    //         });

    //         alert("Form submitted successfully!");

    //         // Reset form
    //         setFormData({
    //             name: "",
    //             email: "",
    //             contact: "",
    //         });
    //     } catch (error) {
    //         console.error("❌ Error sending data to Salesforce:", error);
    //         alert("Failed to submit form. Please try again.");
    //     }

    //     setIsSubmitting(false);
    // };



    const handleSubmit = async (e) => {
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

  setIsSubmitting(true);

  try {
    // Get UTM params from URL
    const urlParams = new URLSearchParams(window.location.search);
    const utmSource = urlParams.get("utm_source") || "Website";
    const utmMedium = urlParams.get("utm_medium") || "Website";

    const PROJECT_NAME = "Ankuraa Pristine Park";
    const CAMPAIGN_SRD = "6967a9a3e1148788575f0220";

    // 🔹 Sell.do endpoint
    const url = new URL("https://app.sell.do/api/leads/create");

    // API Key
    url.searchParams.append(
      "api_key",
      "ceb5eccd14485c6a8dd1d5c6e09601b8"
    );

    // Lead fields
    url.searchParams.append(
      "sell_do[form][lead][name]",
      trimmedName
    );
    url.searchParams.append(
      "sell_do[form][lead][email]",
      trimmedEmail
    );
    url.searchParams.append(
      "sell_do[form][lead][phone]",
      trimmedContact
    );

    // ✅ Campaign → Project binding
    url.searchParams.append(
      "sell_do[campaign][srd]",
      CAMPAIGN_SRD
    );

    // ✅ Always keep project name (visible in Notes)
    url.searchParams.append(
      "sell_do[form][note][content]",
      `Project Interested: ${PROJECT_NAME} | Source: ${utmSource} | Medium: ${utmMedium}`
    );

    // Send to Sell.do
    await fetch(url.toString(), {
      method: "POST",
      mode: "no-cors", // required for frontend Sell.do
    });

    console.log("✅ Data sent to Sell.do:", {
      name: trimmedName,
      email: trimmedEmail,
      contact: trimmedContact,
      utmSource,
      utmMedium,
      project: PROJECT_NAME,
    });

    alert("Form submitted successfully!");

    // Reset form
    setFormData({
      name: "",
      email: "",
      contact: "",
    });

  } catch (error) {
    console.error("❌ Error sending data to Sell.do:", error);
    alert("Failed to submit form. Please try again.");
  }

  setIsSubmitting(false);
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
                        alt="Pristine park logo"
                        className="empire-living-icon"
                    />
                    <p className="foopara1">Contact us to begin </p>
                    <p className="margin-bottom-large">
                        your journey to iconic living.
                    </p>

                    <h3 className="fooAdd">Address</h3>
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
                            alt="Ankuraa Group Icon"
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
                            <button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? "Submitting..." : "Submit"}
                            </button>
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
                            alt="Ankuraa group icon"
                            className="bottom-icon"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
