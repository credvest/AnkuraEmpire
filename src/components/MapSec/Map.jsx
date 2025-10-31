import React, { useState } from "react";
import "./Map.css";
import faqopen from "../../assets/images/faqopen.svg";
import faqclose from "../../assets/images/faqclose.svg";

const faqData = [
    {
        question: "IT Hubs",
        answers: [
            { time: "22 MINS", place: "EPIP Zone Whitefield" },
            { time: "18 MINS", place: "Prasad Tech Park" },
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
                        title="Ankura Empire Living Location"
                        src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3887.996969577017!2d77.75995907507648!3d12.97204538734333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTLCsDU4JzE5LjQiTiA3N8KwNDUnNDUuMSJF!5e0!3m2!1sen!2sin!4v1761820291116!5m2!1sen!2sin"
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
