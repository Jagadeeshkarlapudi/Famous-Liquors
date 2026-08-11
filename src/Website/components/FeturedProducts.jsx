import React, { useEffect, useState } from "react";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { API_ENDPOINTS } from "../../API/Endpoints";

import "swiper/css";
import "swiper/css/navigation";

// import "./FeaturedProducts.css";

const IMAGE_URL =
  "https://winemart.nivsee.com/uploads/products/";

const FeaturedProducts = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedProducts();
  }, []);

  const getFeaturedProducts = async () => {

    try {

      const res = await axios.get(API_ENDPOINTS.featured);

      setProducts(res.data.data);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (
      <div className="text-center py-5">
        Loading Featured Products...
      </div>
    );

  }

  return (

    <section className="featured-section container-fluid">

      <div className="section-header">

        <h2>Featured Products</h2>

        <button className="view-btn">
          View All
        </button>

      </div>

      <Swiper

        modules={[Navigation, Autoplay]}

        navigation

        // autoplay={{
        //   delay: 3500,
        //   disableOnInteraction: false,
        // }}

        loop={true}

        spaceBetween={20}

        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          576: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          992: {
            slidesPerView: 4,
          },
          1200: {
            slidesPerView: 3,
          },
        }}

      >

                {products.map((product) => (

          <SwiperSlide key={product.id}>

            <div className="featured-card">

              <div className="product-image">

                <img
                  src={`${IMAGE_URL}${product.image}`}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src =
                      "https://placehold.co/300x300?text=No+Image";
                  }}
                />

              </div>

              <div className="product-content">

                <h5 className="product-name">

                  {product.name}

                </h5>

                <p className="product-volume mb-0">

                  {product.volume}

                </p>

                <div className="product-info">

                  <span className="category">

                    {product.category_name}

                  </span>

                  <span className="brand">

                    {product.brand}

                  </span>

                </div>

                <div className="product-extra">

                  <span>

                    🌍 {product.country}

                  </span>

                  <span>

                    🍷 {product.alcohol_percentage}

                  </span>

                </div>

                <button className="cart-btn">

                  Add To Cart

                </button>

              </div>

            </div>

          </SwiperSlide>

        ))}

      </Swiper>

    </section>

  );

};

export default FeaturedProducts;