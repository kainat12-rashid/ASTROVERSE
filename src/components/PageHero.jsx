export default function PageHero({
  label,
  title,
  accent,
  description,
  image = "/images/hero-galaxy.jpg",
  position = "center",
  children
}) {
  return (
    <header className="page-hero">
      <div
        className="page-hero-image"
        style={{ backgroundImage: `url(${image})`, backgroundPosition: position }}
      />
      <div className="page-hero-overlay" />
      <div className="page-hero-content">
        <span className="eyebrow">✦ {label}</span>
        <h1>
          {title} {accent && <span>{accent}</span>}
        </h1>
        <p>{description}</p>
        {children}
      </div>
    </header>
  );
}
