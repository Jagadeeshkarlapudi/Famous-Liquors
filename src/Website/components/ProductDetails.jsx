import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

import { API_ENDPOINTS } from "../../API/Endpoints";

// import "./ProductDetails.css";

const IMAGE_URL =
"https://winemart.nivsee.com/uploads/products/";

const ProductDetails = () => {

    const { slug } = useParams();

    const [product,setProduct]=useState(null);

    const [loading,setLoading]=useState(true);

    useEffect(()=>{

        fetchProduct();

    },[slug]);

    const fetchProduct=async()=>{

        try{

            const res=await axios.get(
                `${API_ENDPOINTS.productdetails}/${slug}`
            );

            setProduct(res.data.data);

        }catch(err){

            console.log(err);

        }finally{

            setLoading(false);

        }

    };

    if(loading){

        return(
            <div className="container py-5 text-center">

                Loading...

            </div>
        )

    }

    return(

        <section className="product-details">

            <div className="container">

                <div className="row">

                    <div className="col-lg-5">

                        <div className="product-image">

                            <img
                                src={`${IMAGE_URL}${product.image}`}
                                alt={product.name}
                            />

                        </div>

                    </div>

                    <div className="col-lg-7">

                        <h2>

                            {product.name}

                        </h2>

                        <span className="badge bg-success">

                            {product.category_name}

                        </span>

                        <h5 className="mt-3">

                            Brand : {product.brand}

                        </h5>

                        <p>

                            Country : {product.country}

                        </p>

                        <p>

                            Volume : {product.volume}

                        </p>

                        <p>

                            Alcohol : {product.alcohol_percentage}

                        </p>

                        <button className="btn btn-success mt-4">

                            Add To Cart

                        </button>

                    </div>

                </div>

            </div>

        </section>

    );

};

export default ProductDetails;