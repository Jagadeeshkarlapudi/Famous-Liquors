import axios from "axios";
import React, { useEffect, useState } from "react";
import { API_ENDPOINTS } from "../../API/Endpoints";
// import "./Navbar.css";

import {
  FaSearch,
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaUser,
} from "react-icons/fa";

// import logo from "../../assets/logo.png"; // Change your logo path


const Navbar = () => {
  // const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {

            const res = await axios.get(API_ENDPOINTS.categories);

            setCategories(res.data.data);

        } catch (err) {
            console.log(err);
        }
    };

    const toggleMenu = () => {
        setMobileMenu(!mobileMenu);
    };

 

    return (
    <>
      <header className="navbar-wrapper">

        <div className="top-navbar container-fluid">

          {/* Logo */}

          <div className="logo-section">
            {/* <img src={logo} alt="Liquor Mart" /> */}
            <a href="" className="text-decoration-none fw-bold text-white">Famous Liquors</a>
          </div>

          {/* Search */}

          <div className="search-section">

            <input
              type="text"
              placeholder="Search Wine, Beer, Whisky..."
            />

            <button>
              <FaSearch />
            </button>

          </div>

          {/* Right */}

          <div className="right-section">

            <button className="login-btn">
              Login
            </button>

            <button className="signup-btn">
              Create Account
            </button>

            <div className="cart">

              <FaShoppingCart />

              <span>2</span>

            </div>

          </div>

          {/* Hamburger */}

          <div
            className="hamburger"
            onClick={toggleMenu}
          >

            {mobileMenu ? <FaTimes /> : <FaBars />}

          </div>

        </div>

        {/* Bottom Navbar */}

<nav className="bottom-navbar">

    <ul>

        <li>
            <a href="/">Home</a>
        </li>

        {categories.map((category) => (

            <li key={category.id}>

                <a href={`/category/${category.id}`}>

                    {category.name}

                </a>

            </li>

        ))}

    </ul>

</nav>

{/* Mobile Menu */}

<div className={`mobile-menu ${mobileMenu ? "active" : ""}`}>

    <div className="mobile-header">

        {/* <img
            src={logo}
            alt="logo"
        /> */}
            <a href="" className="text-decoration-none fw-bold text-white">Liquor Mart</a>


        <FaTimes
            className="close-btn"
            onClick={toggleMenu}
        />

    </div>

    <div className="mobile-search">

        <input
            type="text"
            placeholder="Search Products..."
        />

        <button>

            <FaSearch />

        </button>

    </div>

    <ul>

       <li>
    <a href="/">Home</a>
</li>

{categories.map((category) => (

    <li key={category.id}>

        <a href={`/category/${category.id}`}>

            {category.name}

        </a>

    </li>

))}

    </ul>

    <div className="mobile-buttons">

        <button className="login-btn">

            Login

        </button>

        <button className="signup-btn">

            Create Account

        </button>

    </div>

    <div className="mobile-cart">

        <FaShoppingCart />

        <span>Cart (2)</span>

    </div>

</div>

</header>

</>

);

};

export default Navbar;