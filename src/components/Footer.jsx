import { Link } from "react-router-dom";
import { conference } from "../data/conference";
import { ArrowRight } from "./Icons";

const about = [
  { to: "/#about", label: "About Conference" },
  { to: "/#dates", label: "Important Dates" },
  { to: "/program#organizers", label: "Organizers" },
  { to: "/program#committee", label: "Committee" },
];
const quick = [
  { to: "/#callforpapers", label: "Call for Papers" },
  { to: "/registration", label: "Online Registration" },
  { to: "/program#keynote", label: "Plenary/Keynote/Invited Speakers" },
];

function Column({ title, items }) {
  return (
    <div className="footer-col">
      <h3>{title}</h3>
      <ul>
        {items.map((i) => (
          <li key={i.label}>
            <Link to={i.to}>
              <ArrowRight className="icon-md" /> {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-cols">
        <Column title="ABOUT" items={about} />
        <Column title="QUICK LINKS" items={quick} />
      </div>
      <div className="footer-bottom">
        <p>
          Contact: <a href={`mailto:${conference.contactEmail}`}>{conference.contactEmail}</a> |{" "}
          <Link to="/reach-us">Reach Us</Link>
        </p>
        <p>
          Copyright © {conference.year} | {conference.shortName} | SRM INSTITUTE OF SCIENCE AND
          TECHNOLOGY, TIRUCHIRAPPALLI
        </p>
        {conference.developedBy && (
          <p>
            Developed by{" "}
            <a href={conference.developedBy.url} target="_blank" rel="noopener noreferrer">
              <strong>{conference.developedBy.name}</strong>
            </a>
          </p>
        )}
      </div>
    </footer>
  );
}
