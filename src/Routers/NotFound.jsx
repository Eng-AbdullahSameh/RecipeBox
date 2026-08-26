import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, House } from "react-bootstrap-icons";

import "./../Styles/NotFound.css";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <main className="not-found-page">
      <div className="container">
        <section className="not-found-card">
          <div className="not-found-number">404</div>

          <h1>Oops! Page Not Found</h1>

          <p>Looks like this page wandered out of the Recipe Box.</p>

          <button
            type="button"
            className="not-found-btn"
            onClick={() => navigate("/")}>
            <House size={17} />
            Back to Recipe Box
          </button>
        </section>
      </div>
    </main>
  );
};

export default NotFound;
