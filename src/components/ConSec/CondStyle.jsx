import React from "react";
import "./CondStyle.css";
import backgroundImage from "../../assets/images/constyle.png";
const CondStyle = () => {
    return (
        <div className="condstyle-container">
            <div
                className="cond-style"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            >
                <div className="cond-text">Condominium-Style Living</div>
            </div>
        </div>
    );
};

export default CondStyle;
