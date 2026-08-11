import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { API_ENDPOINTS } from "../../API/Endpoints";

// import "./LatestProducts.css";

const IMAGE_URL =
  "https://winemart.nivsee.com/uploads/products/";

const LatestProducts = () => {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLatestProducts();
  }, []);

  const getLatestProducts = async () => {

    try {

      const response = await axios.get(
        API_ENDPOINTS.latest
      );

      setProducts(response.data.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <div className="container py-5 text-center">

        Loading Latest Products...

      </div>

    );

  }

  return (

    <section className="latest-section">

      <div className="container">

        <div className="latest-header">

          <div>

            <h2>

              Latest Products

            </h2>

            <p>

              Discover our newest arrivals carefully selected for you.

            </p>

          </div>

          <button
            className="view-all-btn"
            onClick={() => navigate("/latest-products")}
          >

            View All

          </button>

        </div>

        <Swiper

          modules={[Navigation, Autoplay]}

          navigation

          loop={products.length > 5}

          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}

          spaceBetween={20}

          breakpoints={{

            320: {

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

              slidesPerView: 5,

            },

          }}

        >

            {products.map((product) => (

  <SwiperSlide key={product.id}>

    <div className="latest-card">

      {/* Product Image */}

      <div className="latest-image">

        <img
          src={`${IMAGE_URL}${product.image}`}
          alt={product.name}
          onError={(e) => {
            e.target.src =
              "https://placehold.co/350x350?text=No+Image";
          }}
        />

      </div>

      {/* Product Details */}

      <div className="latest-content">

        <h5 className="product-title">

          {product.name}

        </h5>

        <div className="product-meta">

          <span className="volume">

            {product.volume}

          </span>

        </div>

        <div className="product-category">

          <span>

            {product.category_name}

          </span>

        </div>

        <div className="product-brand">

          Brand : <strong>{product.brand}</strong>

        </div>

        <div className="product-country">

          Country : {product.country}

        </div>

        <div className="product-alcohol">

          Alcohol : {product.alcohol_percentage}

        </div>

        <button
          className="cart-button"
          onClick={() =>
            navigate(`/product/${product.slug}`)
          }
        >

          View Product

        </button>

      </div>

    </div>

  </SwiperSlide>

))}

</Swiper>

</div>

</section>

);

};

export default LatestProducts;