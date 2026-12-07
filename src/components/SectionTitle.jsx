
import "./SectionTitle.css";

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
}) {
  return (
    <div className={`section-title section-${align}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}
