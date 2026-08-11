import React from "react";
// import "./OffersBanner.css";

import c1 from "../../assets/images/c1.png"
import c2 from "../../assets/images/c2.png"
import c3 from "../../assets/images/c3.png"


const offers = [
  {
    id: 1,
    image: c1,
    title: "Premium Whisky",
    subtitle: "Up To 30% OFF",
    button: "Shop Now",
  },
  {
    id: 2,
    image: c2,
    title: "Premium Wines",
    subtitle: "Buy 2 Get 1 Free",
    button: "Explore",
  },
  {
    id: 3,
    image: c3,
    title: "Weekend Sale",
    subtitle: "Flat ₹500 OFF",
    button: "Grab Offer",
  },
];

const OffersBanner = () => {
  return (
    <section className="offers-section">

      <div className="container">

        <div className="offers-header">

          <h2>Special Offers</h2>

          <p>
            Exclusive deals crafted for every celebration.
          </p>

        </div>

        <div className="row g-4">

          {offers.map((offer) => (

            <div
              className="col-lg-4 col-md-6"
              key={offer.id}
            >

              <div className="offer-card">

                <img
                  src={offer.image}
                  alt={offer.title}
                />

                <div className="offer-overlay">

                  <span>

                    {offer.subtitle}

                  </span>

                  <h3>

                    {offer.title}

                  </h3>

                  <button>

                    {offer.button}

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default OffersBanner;