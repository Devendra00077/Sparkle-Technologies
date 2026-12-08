
// File: FRONTEND/src/pages/NotFound.jsx
// Last Updated: 08 December 2026

import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Home, SearchX } from "lucide-react";
import "./NotFound.css";

const NotFound = () => {
  return (
    <main className="notfound-page">
      <div className="notfound-glow notfound-glow-one" />
      <div className="notfound-glow notfound-glow-two" />

      <div className="notfound-content">
        <div className="notfound-icon">
          <SearchX size={38} />
        </div>

        <span className="notfound-label">OOPS! PAGE NOT FOUND</span>

        <h1>
          4<span>0</span>4
        </h1>

        <h2>Looks like you're lost in space.</h2>

        <p>
          The page you're looking for doesn't exist, may have been moved,
          or is temporarily unavailable. Let's get you back on track.
        </p>

        <div className="notfound-actions">
          <Link to="/" className="notfound-home-btn">
            <Home size={18} />
            Back to Home
          </Link>

          <button
            type="button"
            className="notfound-back-btn"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        <div className="notfound-bottom">
          <span>SPARKLE TECHNOLOGIES</span>
          <span>Ideas into Digital Reality.</span>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
