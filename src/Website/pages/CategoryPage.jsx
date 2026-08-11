import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

import { API_ENDPOINTS } from "../../API/Endpoints";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// import "./CategoryPage.css";

const IMAGE_URL =
  "https://winemart.nivsee.com/uploads/products/";

const CategoryPage = () => {

    const { id } = useParams();

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchProducts();

    }, [id]);

    const fetchProducts = async () => {

        try {

            const response = await axios.get(
                `https://winemart.nivsee.com/api/categories/${id}/products`
            );
            console.log(response)
            setProducts(response.data.data);
            

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (
            <div className="container py-5 text-center">

                Loading...

            </div>
        );

    }

    return (
<>
<Navbar/>
        <section className="category-page">

            <div className="container">

                {/* <h2 className="page-title">

                    {slug.toUpperCase()}

                </h2> */}

              <div className="products-grid">

    {products.length > 0 ? (

        products.map((product) => (

            <div
                className="product-card"
                key={product.id}
            >

                <div className="product-image">

                    <img
                         src={`${IMAGE_URL}${product.image}`}
                               
                        alt={product.name}
                        onError={(e) => {
                            e.target.src = "https://placehold.co/300x300?text=No+Image";
                        }}
                    />

                </div>

                <div className="product-content">

                    <h5>{product.name}</h5>

                    <span>{product.volume}</span>

                    <p>{product.brand}</p>

                    <button>

                        View Product

                    </button>

                </div>

            </div>

        ))

    ) : (

        <div className="no-products">

            {/* <img
                src={noImage}
                alt="No Products"
            /> */}

            <h3>

                No Products Found

            </h3>

            <p>

                Sorry, there are no products available in this category.

            </p>

        </div>

    )}

</div>

            </div>

        </section>
        <Footer/>
        </>

    );

};

export default CategoryPage;