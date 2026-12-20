import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Close, Menu } from "./Icons";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/program", label: "Program" },
  {
    label: "Author Guidelines",
    children: [
      { to: "/registration", label: "Instructions" },
      { to: "/submissions", label: "Paper Submission" },
      { to: "/register", label: "Registration" },
    ],
  },
  { to: "/advisory-board", label: "Advisory Board" },
  { to: "/plan-travel", label: "Plan Travel" },
  { to: "/reach-us", label: "Reach Us" },
];

const guidelinePaths = ["/registration", "/submissions", "/register"];

export default function Navbar() {
  const location = useLocation();
  // The menu is "open" only for the location it was opened on, so it closes
  // automatically whenever the user navigates.
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === location.key;

  const navClass = ({ isActive }) => "nav-link" + (isActive ? " active" : "");

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo" aria-label="SRM IST Tiruchirappalli – Home">
        <img src="/images/srm-logo.png" alt="SRMIST Trichy Logo" />
      </Link>

      <nav className="nav-desktop" aria-label="Main">
        {links.map((l) =>
          l.children ? (
            <div
              key={l.label}
              className={
                "nav-dropdown" +
                (guidelinePaths.includes(location.pathname) ? " active" : "")
              }
            >
              <button type="button" className="nav-link nav-dropdown-toggle">
                {l.label} <ChevronDown className="icon-sm" />
              </button>
              <div className="nav-dropdown-menu">
                {l.children.map((c) => (
                  <Link key={c.to} to={c.to}>
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <NavLink key={l.to} to={l.to} end={l.end} className={navClass}>
              {l.label}
            </NavLink>
          )
        )}
      </nav>

      <button
        type="button"
        className="nav-burger"
        onClick={() => setOpenAt(open ? null : location.key)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? <Close /> : <Menu />}
      </button>

      <div className={"nav-mobile" + (open ? " open" : "")}>
        {links.map((l) =>
          l.children ? (
            <div key={l.label} className="nav-mobile-group">
              <p>{l.label}</p>
              {l.children.map((c) => (
                <Link key={c.to} to={c.to} className="nav-mobile-sub">
                  {c.label}
                </Link>
              ))}
            </div>
          ) : (
            <NavLink key={l.to} to={l.to} end={l.end} className={navClass}>
              {l.label}
            </NavLink>
          )
        )}
      </div>
    </header>
  );
}
