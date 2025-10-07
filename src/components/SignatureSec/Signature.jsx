import React, { useState, useRef, useEffect } from "react";
import "./Signature.css";
import sig1 from "../../assets/images/sig1.png";
import sig2 from "../../assets/images/sig2.png";
import sig3 from "../../assets/images/sig3.jpg";
import sig4 from "../../assets/images/sig4.png";
import sig5 from "../../assets/images/sig5.jpg";
import sig6 from "../../assets/images/sig6.jpg";

const Signature = () => {
    const boxes = [
        {
            id: 1,
            img: sig1,
            overlay: "Text 1",
            belowText: "Below 1",
        },
        {
            id: 2,
            img: sig2,
            overlay: "Text 2",
            belowText: "Below 2",
        },
        {
            id: 3,
            img: sig3,
            overlay: "Text 3",
            belowText: "Below 3",
        },
        {
            id: 4,
            img: sig4,
            overlay: "Text 4",
            belowText: "Below 4",
        },
        {
            id: 5,
            img: sig5,
            overlay: "Text 5",
            belowText: "Below 5",
        },
        {
            id: 6,
            img: sig6,
            overlay: "Text 6",
            belowText: "Below 6",
        },
    ];

    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const cloneCount = isMobile ? 1 : 3;
    const slideWidth = isMobile ? 420 : 440; // fixed width + gap

    const [currentIndex, setCurrentIndex] = useState(cloneCount);
    const [transition, setTransition] = useState(true);

    const trackRef = useRef();

    const clonesStart = boxes.slice(-cloneCount);
    const clonesEnd = boxes.slice(0, cloneCount);
    const slides = [...clonesStart, ...boxes, ...clonesEnd];

    const nextSlide = () => {
        setTransition(true);
        setCurrentIndex((prev) => prev + cloneCount);
    };

    const prevSlide = () => {
        setTransition(true);
        setCurrentIndex((prev) => prev - cloneCount);
    };

    const handleTransitionEnd = () => {
        if (currentIndex === slides.length - cloneCount) {
            setTransition(false);
            setCurrentIndex(cloneCount);
        }
        if (currentIndex === 0) {
            setTransition(false);
            setCurrentIndex(boxes.length);
        }
    };

    return (
        <div className="signature-container">
            <div className="signature-heading">
                <h2>Signature Slider</h2>
            </div>

            <div className="slider-container">
                <button className="arrow left-arrow" onClick={prevSlide}>
                    &lt;
                </button>

                <div className="slider-viewport">
                    <div
                        className="slider-track"
                        ref={trackRef}
                        style={{
                            transform: `translateX(-${
                                currentIndex * slideWidth
                            }px)`,
                            transition: transition
                                ? "transform 0.5s ease-in-out"
                                : "none",
                        }}
                        onTransitionEnd={handleTransitionEnd}
                    >
                        {slides.map((box, index) => (
                            <div key={index} className="slider-box">
                                <div className="image-container">
                                    <img src={box.img} alt={`Box ${box.id}`} />
                                    <div className="overlay">{box.overlay}</div>
                                </div>
                                <p className="below-text">{box.belowText}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <button className="arrow right-arrow" onClick={nextSlide}>
                    &gt;
                </button>
            </div>
        </div>
    );
};

export default Signature;
