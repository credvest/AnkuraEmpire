import React, { useState, useEffect, useRef } from "react";
import "./Signature.css";

import img1 from "../../assets/images/Limited.webp";
import img2 from "../../assets/images/Newyork.webp";
import img3 from "../../assets/images/Expansive.webp";
import img4 from "../../assets/images/Condo.webp";
import img5 from "../../assets/images/Location.webp";
import img6 from "../../assets/images/Vaastu.webp";

const Signature = () => {
    const images = [
        {
            src: img1,
            title: "Limited Edition Residences",
            paragraph: "Exclusivity designed for the privileged few.",
            alt: "Close-up of a modern high-rise building exterior with staggered balconies and a light-colored facade.",
        },
        {
            src: img2,
            title: "New York-Inspired Sophistication",
            paragraph:
                "High ceilings, airy layouts, and natural light in abundance.",
            alt: "Luxury master bedroom with integrated glass walk-in closet and warm lighting.",
        },
        {
            src: img3,
            title: "Expansive Sun Decks",
            paragraph:
                "Designed for relaxation and entertainment with stunning views.",
            alt: "Contemporary living and dining area in soft white tones with skyline views through tall glass windows.",
        },
        {
            src: img4,
            title: "Condominium-Styled Comfort",
            paragraph: "Perfectly balancing privacy and modern living.",
            alt: "Elegant living and dining area with marble floors, a wall-mounted TV, and large windows overlooking the city.",
        },
        {
            src: img5,
            title: "Prime Whitefield Location",
            paragraph:
                "Close to IT corridors, top schools, and healthcare facilities.",
            alt: "Aerial view of a modern high-rise apartment building with a rooftop pool, surrounded by expansive green lawn.",
        },
        {
            src: img6,
            title: "Vastu-Compliant Designs",
            paragraph:
                "Close to IT corridors, top schools, and healthcare facilities.",
            alt: "Elegant bedroom featuring a modern light fixture, built-in desk, and sliding glass doors with an outside view.",
        },
    ];

    const [index, setIndex] = useState(6);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [itemsPerSlide, setItemsPerSlide] = useState(3);
    const trackRef = useRef(null);

    const updateItemsPerSlide = () => {
        if (window.innerWidth <= 768) {
            setItemsPerSlide(1);
        } else {
            setItemsPerSlide(3);
        }
    };

    useEffect(() => {
        updateItemsPerSlide();
        window.addEventListener("resize", updateItemsPerSlide);
        return () => window.removeEventListener("resize", updateItemsPerSlide);
    }, []);

    const displayImages = [...images, ...images, ...images];

    const handleNext = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setIndex((prev) => prev + itemsPerSlide);
    };

    const handlePrev = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setIndex((prev) => prev - itemsPerSlide);
    };

    const handleTransitionEnd = () => {
        setIsTransitioning(false);
        if (index >= images.length * 2) {
            setIndex((prev) => prev - images.length);
        } else if (index < images.length) {
            setIndex((prev) => prev + images.length);
        }
    };

    return (
        <div className="signature-section">
            <div className="signature-header">
                <div className="sig-main-head">
                    <div className="sig-line"></div>
                </div>

                <p>Signature Highlights</p>
                <div className="sig-main-head1">
                    <div className="sig-line1"></div>
                </div>
            </div>
            <div className="signature-slider">
                <button className="arrow left" onClick={handlePrev}>
                    &#10094;
                </button>

                <div className="slider-window">
                    <div
                        ref={trackRef}
                        className={`slider-track ${
                            isTransitioning ? "transition" : ""
                        }`}
                        style={{
                            transform: `translateX(-${
                                (index * 100) / itemsPerSlide
                            }%)`,
                        }}
                        onTransitionEnd={handleTransitionEnd}
                    >
                        {displayImages.map((item, i) => (
                            <div
                                className="slide"
                                key={i}
                                style={{ flex: `0 0 ${100 / itemsPerSlide}%` }}
                            >
                                <div className="image-container">
                                    <img src={item.src} alt={item.alt} />
                                    <div className="overlay-text">
                                        {item.title}
                                    </div>
                                </div>
                                <div className="sli-text-content">
                                    <p className="image-paragraph">
                                        {item.paragraph}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <button className="arrow right" onClick={handleNext}>
                    &#10095;
                </button>
            </div>
        </div>
    );
};

export default Signature;
