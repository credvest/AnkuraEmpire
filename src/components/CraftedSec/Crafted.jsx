import React, { useState } from "react";
import "./Crafted.css";
import sampleImg from "../../assets/images/crafted.webp";
import buttonIcon from "../../assets/images/ArrIcon.svg";
import Popup from "../PopupSec/Popup"; // ✅ import your popup

const Crafted = () => {
    const [showPopup, setShowPopup] = useState(false);

    const openPopup = () => setShowPopup(true);
    const closePopup = () => setShowPopup(false);

    return (
        <div className="main-container">
            <div className="craftcontainer">
                {/* Left side */}
                <div className="craleftside">
                    <p className="craftheading">
                        Crafted for the Discerning Few
                    </p>
                    <p className="craftpara1">
                        Empire Living by Ankuraa Developers presents limited
                        edition residences inspired by the iconic sophistication
                        of New York. These exclusive condominium-styled homes
                        feature expansive sun decks, sleek layouts, and
                        meticulously curated interiors, redefining modern
                        elegance.
                    </p>
                    <p className="craftpara2">
                        Step into a home that’s not just a residence, but a
                        masterpiece of refined living.
                    </p>

                    {/* ✅ Both buttons open popup */}
                    <button className="craftbtn" onClick={openPopup}>
                        Book my site visit
                        <img
                            src={buttonIcon}
                            alt="icon"
                            className="craftbtnicon"
                        />
                    </button>
                </div>

                {/* Right side */}
                <div className="crarightside">
                    <div className="craftline1"></div>
                    <div className="crarightimgdiv">
                        <img
                            src={sampleImg}
                            alt="Stylish living and dining room with floor-to-ceiling glass windows showcasing a skyline view."
                        />
                        <div className="craftline2"></div>
                    </div>
                    <p className="mobcp">
                        Step into a home that’s not just a residence, but a
                        masterpiece of refined living.
                    </p>

                    <button className="mobbtn" onClick={openPopup}>
                        Book my site visit
                        <img
                            src={buttonIcon}
                            alt="icon"
                            className="craftbtnicon"
                        />
                    </button>
                </div>
            </div>

            {/* ✅ Popup rendered conditionally */}
            <Popup visible={showPopup} onClose={closePopup} />
        </div>
    );
};

export default Crafted;
