import React, { useEffect, useState } from "react";
// import "./HeroSlider.css";

import banner1 from "../../assets/images/b1.png"
import banner2 from "../../assets/images/b2.png"
import banner3 from "../../assets/images/b3.png"
// import banner4 from "../../assets/images/b4.png"

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const banners = [
  banner1,
  banner2,
  banner3,
//   banner4,
];

const HeroSlider = () => {

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrent((prev) =>
        prev === banners.length - 1 ? 0 : prev + 1
      );

    }, 4000);

    return () => clearInterval(interval);

  }, []);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === banners.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? banners.length - 1 : prev - 1
    );
  };

  return (
    <section className="hero-slider">

      <button
        className="slider-btn left"
        onClick={prevSlide}
      >
        <FaChevronLeft />
      </button>

      <button
        className="slider-btn right"
        onClick={nextSlide}
      >
        <FaChevronRight />
      </button>

      <div
        className="slider-wrapper"
        style={{
          transform: `translateX(-${current * 100}%)`,
        }}
      >

                {banners.map((image, index) => (

          <div
            className="slide"
            key={index}
          >

            <img
              src={image}
              alt={`Banner ${index + 1}`}
            />

          </div>

        ))}

      </div>

      <div className="slider-dots">

        {banners.map((_, index) => (

          <span
            key={index}
            className={
              current === index
                ? "dot active"
                : "dot"
            }
            onClick={() => setCurrent(index)}
          />

        ))}

      </div>

    </section>
  );
};

export default HeroSlider;