import React from "react";
import "./Demand.css";
import backgroundImage from "../../assets/images/demand1.webp";
const CondStyle = () => {
    return (
        <div
            className="demand-style"
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div>
                <div className="demand-text">
                    Empire Living is a lifestyle crafted for those who
                </div>
                <div className="demand-text1">
                    demand distinction and excellence.
                </div>
            </div>
        </div>
    );
};

export default CondStyle;
