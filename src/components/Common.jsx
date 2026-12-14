import { Check } from "./Icons";

// "ABOUT THE <span>CONFERENCE</span>" style heading: blue + yellow.
export function SectionTitle({ first, second, id, className = "" }) {
  return (
    <h2 id={id} className={"section-title " + className}>
      {first} {second && <span>{second}</span>}
    </h2>
  );
}

export function PageBanner({ image, title }) {
  return (
    <div className="page-banner" style={{ backgroundImage: `url(${image})` }}>
      {title && (
        <div className="page-banner-inner">
          <h1>{title}</h1>
          <hr />
        </div>
      )}
    </div>
  );
}

export function CheckList({ items }) {
  return (
    <ul className="check-list">
      {items.map((t) => (
        <li key={t}>
          <Check className="icon-md" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export const TBA = () => <span className="tba">To be announced</span>;
