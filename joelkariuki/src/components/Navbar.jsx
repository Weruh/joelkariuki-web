import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { media } from "../images/assets.js";
import "./Navbar.css";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/mythosreset", label: "Mythos Reset" },
  { to: "/vault", label: "The Vault" },
  { to: "/shop", label: "Shop" },
  { to: "/contact", label: "Contact" },
];

const actionLinks = [
  { to: "/contact", label: "Let's Connect", className: "connect-btn" },
  { to: "/mythosreset", label: "Book A Session", className: "book-btn" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const renderNavLink = (to, label, className = "nav-link") => (
    <NavLink
      to={to}
      end={to === "/"}
      className={({ isActive }) => {
        const classes = className.split(" ").filter(Boolean);
        if (isActive) classes.push("is-active");
        return classes.join(" ");
      }}
    >
      {label}
    </NavLink>
  );

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="logo" aria-label="Joel M Kariuki home">
          {media.logo && <img src={media.logo} alt="" aria-hidden="true" />}
          <span className="brand-text">
            <span className="brand-name">Joel M Kariuki</span>
          </span>
        </NavLink>

        <nav className="nav" aria-label="Primary">
          <ul>
            {navLinks.map(({ to, label }) => (
              <li key={to}>{renderNavLink(to, label)}</li>
            ))}
          </ul>
        </nav>

        <div className="actions">
          {actionLinks.map(({ to, label, className }) => (
            <span key={label}>{renderNavLink(to, label, `nav-link ${className}`)}</span>
          ))}
        </div>

        <div className="mobile-nav">
          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          {menuOpen && (
            <ul id="mobile-menu" className="menu-list">
              {navLinks.map(({ to, label }) => (
                <li key={to}>{renderNavLink(to, label)}</li>
              ))}
              {actionLinks.map(({ to, label, className }) => (
                <li key={label}>{renderNavLink(to, label, `nav-link ${className}`)}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}
