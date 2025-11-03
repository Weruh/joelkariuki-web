import React from "react";
import "./HeroBanner.css";

const DEFAULT_ACTION_CLASS = "btn btn-gradient";

const variantClassMap = {
  primary: DEFAULT_ACTION_CLASS,
  secondary: "btn outline",
  pay: "btn btn-pay",
};

const getActionClass = ({ variant, className }) => {
  if (className) return className;
  if (variant && variantClassMap[variant]) return variantClassMap[variant];
  if (typeof variant === "string" && variant.includes("btn")) return variant;
  return DEFAULT_ACTION_CLASS;
};

const HeroBanner = ({
  image,
  badge,
  title,
  subtitle,
  bullets = [],
  actions = [],
  align = "center",
  overlay = "deep",
  className = "",
  children,
}) => {
  const innerClasses = [
    "hero-banner__inner",
    `hero-banner__inner--${align}`,
    overlay ? `hero-banner__inner--overlay-${overlay}` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`hero-banner ${className}`}>
      <div
        className={innerClasses}
        style={image ? { backgroundImage: `url(${image})` } : undefined}
      >
        {badge && <span className="badge hero-banner__badge">{badge}</span>}
        {title && <h1 className="hero-banner__title">{title}</h1>}
        {subtitle && <p className="hero-banner__subtitle">{subtitle}</p>}

        {bullets?.length ? (
          <ul className="hero-banner__bullets">
            {bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}

        {children}

        {actions?.length ? (
          <div className="hero-banner__actions">
            {actions.map(
              ({ label, href, onClick, variant, className: actionCls, id }) =>
                href ? (
                  <a
                    key={id || label}
                    className={getActionClass({ variant, className: actionCls })}
                    href={href}
                  >
                    {label}
                  </a>
                ) : (
                  <button
                    key={id || label}
                    type="button"
                    className={getActionClass({ variant, className: actionCls })}
                    onClick={onClick}
                  >
                    {label}
                  </button>
                )
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default HeroBanner;
