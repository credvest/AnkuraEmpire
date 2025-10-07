import React, { useState } from "react";
import "./Map.css";
import faqopen from "../../assets/images/faqopen.svg";
import faqclose from "../../assets/images/faqclose.svg";

const faqData = [
    {
        question: "IT Hubs",
        answers: [
            { time: "10 MINS", place: "The Bangalore School" },
            { time: "21 MINS", place: "Vydehi School of Excellence" },
        ],
    },
    {
        question: "Entertainment",
        answers: [
            { time: "5 MINS", place: "PVR Cinemas" },
            { time: "15 MINS", place: "Forum Shantiniketan" },
        ],
    },
    {
        question: "Educational Institutions",
        answers: [
            { time: "8 MINS", place: "Ryan International School" },
            { time: "18 MINS", place: "New Horizon College" },
        ],
    },
    {
        question: "Healthcare",
        answers: [
            { time: "6 MINS", place: "Columbia Asia Hospital" },
            { time: "12 MINS", place: "Manipal Hospital" },
        ],
    },
];

const Map = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleAnswer = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="map-container">
            <h1 className="mapheading">neighbourhood</h1>
            <p className="mapparagraph">
                Empire Living provides the perfect balance of connectivity and
                exclusivity.
            </p>

            <div className="main-content">
                <div className="map-section">
                    <iframe
                        title="Google Map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019712258928!2d-122.41941508468164!3d37.77492927975995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085814d8d2fdfcf%3A0x3e2a6f0c6e4c8c1a!2sSan+Francisco%2C+CA!5e0!3m2!1sen!2sus!4v1695964956709!5m2!1sen!2sus"
                        width="681px"
                        height="565px"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>
                </div>

                <div className="faq-section">
                    {faqData.map((item, index) => (
                        <div key={index} className="faq-item">
                            <div
                                className="faq-question"
                                onClick={() => toggleAnswer(index)}
                            >
                                {item.question}
                                <img
                                    src={
                                        activeIndex === index
                                            ? faqopen
                                            : faqclose
                                    }
                                    alt="toggle icon"
                                    className="faq-icon-img"
                                />
                            </div>
                            <div
                                className={`faq-answer-container ${
                                    activeIndex === index ? "open" : ""
                                }`}
                            >
                                <div className="faq-answer">
                                    {item.answers.map((ans, i) => (
                                        <p key={i}>
                                            <strong>{ans.time}</strong> –{" "}
                                            <strong>{ans.place}</strong>
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Map;
