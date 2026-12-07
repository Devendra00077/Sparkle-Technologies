// FILE: src/pages/NotFound.jsx

import { Link } from "react-router-dom";
import { ArrowLeft, Home, SearchX } from "lucide-react";
import "./NotFound.css";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found-content">
        <div className="not-found-icon">
          <SearchX size={42} />
        </div>

        <span className="not-found-label">ERROR 404</span>

        <h1>
          Page Not <span>Found</span>
        </h1>

        <p>
          Sorry! The page you're looking for doesn't exist or
          may have been moved.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="not-found-home">
            <Home size={18} />
            Back to Home
          </Link>

          <button
            className="not-found-back"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    </section>
  );
}