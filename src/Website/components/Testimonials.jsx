import React from "react";
// import "./Testimonials.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import {
  FaStar,
  FaQuoteLeft,
} from "react-icons/fa";

// import user1 from "../../assets/testimonials/user1.jpg";
// import user2 from "../../assets/testimonials/user2.jpg";
// import user3 from "../../assets/testimonials/user3.jpg";
// import user4 from "../../assets/testimonials/user4.jpg";

const testimonials = [

  {
    id: 1,
    // image: user1,
    name: "Rahul Sharma",
    city: "Hyderabad",
    rating: 5,
    review:
      "Excellent collection of premium whisky and wines. The delivery was quick and packaging was outstanding. Highly recommended.",
  },

  {
    id: 2,
    // image: user2,
    name: "Priya Reddy",
    city: "Bangalore",
    rating: 5,
    review:
      "Very genuine products with amazing offers. The customer support team was really helpful throughout my purchase.",
  },

  {
    id: 3,
    // image: user3,
    name: "Anil Kumar",
    city: "Chennai",
    rating: 5,
    review:
      "One of the best online liquor stores. Huge collection, reasonable prices and excellent service.",
  },

  {
    id: 4,
    // image: user4,
    name: "Sneha Patel",
    city: "Mumbai",
    rating: 5,
    review:
      "Fantastic shopping experience. Premium quality products and very fast delivery. Will definitely order again.",
  },

];

const Testimonials = () => {

  return (

    <section className="testimonial-section">

      <div className="container">

        <div className="testimonial-header">

          <h2>

            Customer Testimonials

          </h2>

          <p>

            Trusted by thousands of happy customers across India.

          </p>

        </div>

        <Swiper

          modules={[
            Navigation,
            Pagination,
            Autoplay,
          ]}

          navigation

          pagination={{
            clickable: true,
          }}

          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}

          loop={true}

          spaceBetween={25}

          breakpoints={{

            0: {
              slidesPerView: 1,
            },

            768: {
              slidesPerView: 2,
            },

            1200: {
              slidesPerView: 3,
            },

          }}

        >

            {testimonials.map((item) => (

  <SwiperSlide key={item.id}>

    <div className="testimonial-card">

      <div className="quote-icon">

        <FaQuoteLeft />

      </div>

      {/* <div className="testimonial-image">

        <img
          src={item.image}
          alt={item.name}
        />

      </div> */}

      <div className="rating">

        {[...Array(item.rating)].map((_, index) => (

          <FaStar
            key={index}
            className="star"
          />

        ))}

      </div>

      <p className="review">

        "{item.review}"

      </p>

      <h4>

        {item.name}

      </h4>

      <span>

        {item.city}

      </span>

    </div>

  </SwiperSlide>

))}

        </Swiper>

      </div>

    </section>

  );

};

export default Testimonials;