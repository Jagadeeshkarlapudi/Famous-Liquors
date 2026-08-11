import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { API_ENDPOINTS } from "../../API/Endpoints";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


// import "./LatestProductsPage.css";

const IMAGE_URL =
  "https://winemart.nivsee.com/uploads/products/";

const LatestProductsPage = () => {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {

    try {

      const res = await axios.get(
        API_ENDPOINTS.latest
      );

      setProducts(res.data.data);

    } catch (err) {

      console.log(err);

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
<>
<Navbar/>
    <section className="latest-page">

      <div className="container">

        <div className="page-header">

          <h2>

            Latest Products

          </h2>

          <p>

            Browse all newly added premium liquor products.

          </p>

        </div>

        <div className="products-grid">

        {products.map((product) => (

  <div
    className="grid-card"
    key={product.id}
  >

    <div className="grid-image">

      <img
        src={`${IMAGE_URL}${product.image}`}
        alt={product.name}
        onError={(e) => {
          e.target.src =
            "https://placehold.co/300x300?text=No+Image";
        }}
      />

    </div>

    <div className="grid-content">

      <h5>

        {product.name}

      </h5>

      <span className="volume">

        {product.volume}

      </span>

      <p className="category">

        {product.category_name}

      </p>

      <p>

        <strong>Brand:</strong> {product.brand}

      </p>

      <p>

        <strong>Country:</strong> {product.country}

      </p>

      <p>

        <strong>Alcohol:</strong> {product.alcohol_percentage}

      </p>

      <button
        className="view-product-btn"
        onClick={() =>
          navigate(`/product/${product.slug}`)
        }
      >

        View Product

      </button>

    </div>

  </div>

))}

        </div>

      </div>

    </section>
    <Footer/>
</>
  );

};

export default LatestProductsPage;