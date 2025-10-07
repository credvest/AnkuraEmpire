import React from "react";
import "./Crafted.css";
import sampleImg from "../../assets/images/crafted.png"; // replace with your image path

const Crafted = () => {
    return (
        <div className="main-container">
            {/* Left side */}
            <div className="left-side">
                <h2>This is Heading</h2>
                <p>This is the first paragraph with some description.</p>
                <p>This is the second paragraph with more details.</p>
                <button>Click Me</button>
            </div>

            {/* Right side */}
            <div className="right-side">
                <img src={sampleImg} alt="Sample" />
            </div>
        </div>
    );
};

export default Crafted;
