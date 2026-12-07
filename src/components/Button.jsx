
// FILE: src/components/Button.jsx

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "./Button.css";

export default function Button({
  children,
  href = "/contact",
  variant = "primary",
  showIcon = true,
}) {
  return (
    <Link
      to={href}
      className={`custom-button button-${variant}`}
    >
      {children}

      {showIcon && <ArrowUpRight size={18} />}
    </Link>
  );
}
