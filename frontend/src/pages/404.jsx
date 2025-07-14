import React from "react";
import "../assets/css/404.css";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-container">
      <h1 className="oops">Oops!</h1>
      <h2 className="code">404 - PAGE NOT FOUND</h2>
      <p className="message">
        The page you are looking for might have been removed,<br />
        had its name changed, or is temporarily unavailable.
      </p>
      <button className="home-button" onClick={() => navigate("/")}>
        GO TO HOMEPAGE
      </button>
    </div>
  );
};

export default NotFoundPage;
