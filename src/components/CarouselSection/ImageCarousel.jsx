import React, { useState } from "react";
import "./ImageCarousel.css";
import lavishC1 from "../../assets/images/UrbanLux1.webp";
import lavishC2 from "../../assets/images/UrbanLux2.webp";
import lavishC3 from "../../assets/images/UrbanLux3.webp";
import leftarrow from "../../assets/images/lefty.png";
import rightarrow from "../../assets/images/right.png";

const ImageCarousel = () => {
    const images = [
        {
            src: lavishC1,
            alt: "Modern, open-air clubhouse entrance with floor-to-ceiling glass, concrete floors, and lounge seating.",
        },
        {
            src: lavishC2,
            alt: "Elegant bedroom featuring a modern light fixture, built-in desk, and sliding glass doors with an outside view.",
        },
        {
            src: lavishC3,
            alt: "Contemporary living room with a feature accent wall, mounted TV, light wood console, and round dining area.",
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const handleLeftClick = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        );
    };

    const handleRightClick = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === images.length - 1 ? 0 : prevIndex + 1
        );
    };

    return (
        <div className="carousel-section">
            <p className="carosel-heading">A Vision of Urban Luxury</p>
            <div className="orange-line"></div>

            <div className="carousel-container">
                <button
                    className="carousel-arrow left-arrow"
                    onClick={handleLeftClick}
                >
                    <img
                        src={leftarrow}
                        alt="left arrow"
                        className="arrow-class"
                    />
                </button>
                <div className="carousel-images">
                    {images.map((image, index) => {
                        const position =
                            index === currentIndex
                                ? "center"
                                : index ===
                                  (currentIndex - 1 + images.length) %
                                      images.length
                                ? "left"
                                : index === (currentIndex + 1) % images.length
                                ? "right"
                                : "hidden";

                        return (
                            <img
                                key={index}
                                src={image.src}
                                alt={image.alt}
                                className={`carousel-image ${position}`}
                            />
                        );
                    })}
                </div>
                <button
                    className="carousel-arrow right-arrow"
                    onClick={handleRightClick}
                >
                    <img
                        src={rightarrow}
                        alt="right arrow"
                        className="arrow-class"
                    />
                </button>
            </div>
        </div>
    );
};

export default ImageCarousel;
