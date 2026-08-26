import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Search, Heart, PlusLg } from "react-bootstrap-icons";

import logo from "/Logo.png";
import "./../Styles/Header.css";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <Navbar expand="lg" className="recipe-navbar" sticky="top">
      <Container fluid className="recipe-container">
        {/* =========================
            BRAND
        ========================== */}
        <Navbar.Brand as={NavLink} to="/" className="recipe-brand">
          <div className="logo-wrapper">
            <img src={logo} alt="Recipe Box" className="recipe-logo" />
          </div>

          <div className="brand-text">
            <span className="brand-name">Recipe Box</span>

            <span className="brand-tagline">Made with love & flavor</span>
          </div>
        </Navbar.Brand>

        {/* =========================
            MOBILE TOGGLE
        ========================== */}
        <Navbar.Toggle
          aria-controls="recipe-navbar"
          className="recipe-toggler"
        />

        <Navbar.Collapse id="recipe-navbar">
          {/* =========================
              ACTIONS
          ========================== */}
          <div className="recipe-actions ms-auto">
            <button type="button" className="icon-button" aria-label="Search">
              <Search size={19} />
            </button>

            <NavLink
              to="/favorites"
              className="icon-button favorite-button-header"
              aria-label="Favorites">
              <Heart size={18} />
            </NavLink>

            <NavLink to="/add-recipe" className="add-recipe">
              <PlusLg size={15} />
              <span>Add Recipe</span>
            </NavLink>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
