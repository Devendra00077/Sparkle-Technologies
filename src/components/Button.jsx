
/* FILE: FRONTEND/src/components/Button.jsx */

const Button = ({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
  ...props
}) => {
  const buttonClass = `btn ${
    variant === "outline" ? "btn-outline" : ""
  } ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={buttonClass} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
