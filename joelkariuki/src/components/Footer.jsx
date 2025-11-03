import React from "react";
import { media } from "../images/assets.js";
import "./Footer.css";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Mythos Reset", href: "/mythosreset" },
  { label: "The Vault", href: "/vault" },
  { label: "Shop", href: "/shop" },
  { label: "Contact", href: "/contact" },
];

const resourceLinks = [
  { label: "Articles & Insights", href: "/mythoscodex" },
  { label: "Client Stories", href: "/vault" },
  { label: "Toolkits & Programs", href: "/shop" },
  { label: "Private Coaching", href: "/mythosreset" },
];

const socialIcons = [
  {
    label: "Instagram",
    icon: media.instagram_icon,
    href: "https://www.instagram.com/joelmkariuki",
  },
  {
    label: "TikTok",
    icon: media.tiktok_icon,
    href: "https://www.tiktok.com/@joelmkariuki",
  },
  {
    label: "LinkedIn",
    icon: media.linkedin_icon,
    href: "https://www.linkedin.com/in/joelmkariuki",
  },
  {
    label: "YouTube",
    icon: media.youtube_icon,
    href: "https://www.youtube.com/@joelmkariuki",
  },
];

function Footer({
  year = new Date().getFullYear(),
  fullName = "Joel M Kariuki",
  contactEmail = "booking@joelkariuki.com",
  contactPhone = "+254 701 318 388",
}) {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-grid">
        <div className="footer-column">
          <p className="footer-title">Quick Links</p>
          <ul className="footer-list">
            {quickLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <p className="footer-title">Resources</p>
          <ul className="footer-list">
            {resourceLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <p className="footer-title">Contact</p>
          <div className="footer-contact">
            <a href={`mailto:${contactEmail}`}>
              <span className="email-user">{contactEmail}</span>
            </a>
            <a href={`tel:${contactPhone.replace(/\s+/g, "")}`}>
              {contactPhone}
            </a>

            <div className="footer-social" aria-label="Social media">
              {socialIcons
                .filter(({ icon }) => Boolean(icon))
                .map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                  >
                    <img src={icon} alt={label} width="24" height="24" />
                  </a>
                ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <div>&copy; {year} {fullName}. All rights reserved.</div>
        <div className="footer-legal">
          <a href="/legal/privacy">Privacy Policy</a>
          <a href="/legal/terms">Terms & Conditions</a>
        </div>
      </div>

      <a className="sticky-cta" href="/mythosreset">
        Book A Session
      </a>
    </footer>
  );
}

export default Footer;
