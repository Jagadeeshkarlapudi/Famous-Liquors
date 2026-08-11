import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import { API_ENDPOINTS } from "../../API/Endpoints";
import HeroSlider from "../components/HeroSlider";
import FeaturedProducts from "../components/FeturedProducts";
import ShopByCategory from "../components/ShopByCategory";
import LatestProducts from "../components/LatestProducts";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import OffersBanner from "../components/OffersBanner";
// import OffersBanner from "../components/OffersBanner";
function Home() {

   

    return ( 
        <div>

        <Navbar/>
        <HeroSlider/>
        <FeaturedProducts/>
        <ShopByCategory/>
        <LatestProducts/>
        <OffersBanner/>
        <Testimonials/>
        <Footer/>
      

        </div>
     );
}

export default Home;