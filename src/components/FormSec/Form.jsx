import React from "react";
import "./Form.css";
import iconImage from "../../assets/images/locationIcon.svg";
const Form = () => {
    return (
        <div className="form-container">
            {/* Left Side */}
            <div className="left-side">
                <div className="left-div white-text">
                    <p>Paragraph 1 - White</p>
                    <p>Paragraph 2 - White</p>
                    <p>Paragraph 3 - White</p>
                </div>

                <div className="left-div orange-text">
                    <p>Paragraph 4 - Orange</p>
                    <p>Paragraph 5 - Orange</p>
                    <p>Paragraph 6 - Orange</p>
                </div>

                <div className="left-div icon-text">
                    <img src={iconImage} alt="Icon" className="left-icon" />
                    <span>Some Text</span>
                </div>
            </div>

            {/* Right Side */}
            <div className="right-side">
                {/* Top div with gradient */}
                <div className="form-top">Learn more</div>

                {/* Form inputs */}
                <form className="form-fields">
                    <input type="text" placeholder="Name" />
                    <input type="email" placeholder="Email" />
                    <input type="text" placeholder="Contact" />
                    <button type="submit" className="submit-btn">
                        Submit
                    </button>
                </form>

                {/* Orange line with black box */}
                <div className="line-with-box">
                    <div className="line"></div>
                    <div className="box">OR</div>
                    <div className="line"></div>
                </div>

                {/* Book site visit button */}
                <button className="book-btn">Book my site visit</button>
            </div>
        </div>
    );
};

export default Form;
