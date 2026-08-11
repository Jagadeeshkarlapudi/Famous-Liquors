import React from "react";
// import "./Footer.css";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {

  return (

    <footer className="footer">

      <div className="container">

        <div className="row">

          {/* Company */}

          <div className="col-lg-4 col-md-6">

            <h3>

              Famous Liquors

            </h3>

            <p>

              Your trusted destination for premium wines,
              whisky, vodka, beer and imported spirits.
              Experience luxury with every bottle.

            </p>

            <div className="footer-contact">

              <p>

                <FaMapMarkerAlt />

                Hyderabad, Telangana

              </p>

              <p>

                <FaPhoneAlt />

                +91 9876543210

              </p>

              <p>

                <FaEnvelope />

                support@famousliquors.com

              </p>

            </div>

          </div>

          {/* Quick Links */}

          <div className="col-lg-2 col-md-6">

            <h4>

              Quick Links

            </h4>

            <ul>

              <li><a href="/">Home</a></li>

              <li><a href="/">About</a></li>

              <li><a href="/">Products</a></li>

              <li><a href="/">Offers</a></li>

              <li><a href="/">Contact</a></li>

            </ul>

          </div>

          {/* Categories */}

          <div className="col-lg-2 col-md-6">

            <h4>

              Categories

            </h4>

            <ul>

              <li><a href="/">Whisky</a></li>

              <li><a href="/">Wine</a></li>

              <li><a href="/">Beer</a></li>

              <li><a href="/">Vodka</a></li>

              <li><a href="/">Rum</a></li>

            </ul>

          </div>

          {/* Customer */}

          <div className="col-lg-2 col-md-6">

            <h4>

              Customer

            </h4>

            <ul>

              <li><a href="/">Privacy Policy</a></li>

              <li><a href="/">Terms</a></li>

              <li><a href="/">Refund</a></li>

              <li><a href="/">FAQ</a></li>

              <li><a href="/">Support</a></li>

            </ul>

          </div>

          {/* Social */}

          <div className="col-lg-2 col-md-6">

            <h4>

              Follow Us

            </h4>

            <div className="social-icons">

              <a href="#">

                <FaFacebookF />

              </a>

              <a href="#">

                <FaInstagram />

              </a>

              <a href="#">

                <FaLinkedinIn />

              </a>

              <a href="#">

                <FaYoutube />

              </a>

              <a href="#">

                <FaWhatsapp />

              </a>

            </div>

          </div>

        </div>

        <hr />

        <div className="footer-bottom">

          <p>

            © 2026 Famous Liquors. All Rights Reserved.

          </p>

        </div>

      </div>

    </footer>

  );

};

export default Footer;