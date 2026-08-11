import React, { useEffect, useState } from "react";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";


import "swiper/css";
import "swiper/css/navigation";
import { API_ENDPOINTS } from "../../API/Endpoints";

// import "./ShopByCategory.css";

const IMAGE_URL =
  "https://winemart.nivsee.com/uploads/categories/";

const ShopByCategory = () => {

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async () => {

    try {

      const res = await axios.get(API_ENDPOINTS.categories);

      setCategories(res.data.data);
      console.log(res.data.data)

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <section className="category-section container-fluid">

      <div className="category-header">

        <h2>

          Shop by Category

        </h2>

        <p>

          Discover premium liquor categories carefully selected for every occasion.

        </p>

      </div>

      <Swiper

        modules={[Navigation, Autoplay]}

        navigation

        // autoplay={{
        //   delay: 3500,
        //   disableOnInteraction: false,
        // }}

        loop={categories.length > 6}

        spaceBetween={20}

        breakpoints={{

          0:{
            slidesPerView:1
          },

          576:{
            slidesPerView:2
          },

          768:{
            slidesPerView:3
          },

          992:{
            slidesPerView:4
          },

          1200:{
            slidesPerView:6
          }

        }}

      >

        {categories.map((item)=>(

          <SwiperSlide
            key={item.id}
          >

            <div className="category-card">

              <div className="category-image">

                <img

                  src={
                    item.image
                    ? `${IMAGE_URL}${item.image}`
                    : "https://placehold.co/300x300?text=Category"
                  }

                  alt={item.name}

                />

              </div>

              <h5>

                {item.name}

              </h5>

            </div>

          </SwiperSlide>

        ))}

      </Swiper>

    </section>

  );

};

export default ShopByCategory;