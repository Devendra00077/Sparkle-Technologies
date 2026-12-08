
/* FILE: FRONTEND/src/components/SectionTitle.jsx */

const SectionTitle = ({
  eyebrow,
  title,
  description,
  centered = false,
  className = "",
}) => {
  return (
    <div
      className={`section-title ${
        centered ? "section-title-centered" : ""
      } ${className}`}
    >
      {eyebrow && (
        <span className="section-title-eyebrow">
          {eyebrow}
        </span>
      )}

      {title && <h2>{title}</h2>}

      {description && <p>{description}</p>}
    </div>
  );
};

export default SectionTitle;
