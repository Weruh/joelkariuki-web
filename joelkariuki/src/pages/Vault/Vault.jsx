import React, { useEffect, useMemo, useState, useCallback } from "react";
import "./Vault.css";
import vaultReplayFounder from "../../images/vault_replay_founder.png";

const VAULT_PAGE = Object.freeze({
  page: {
    title: "The Vault | Joel M. Kariuki \u2014 The Mythos Architect",
    url: "/vault",
    meta_description:
      "The Vault is where silent battles are decoded into sovereign systems. Case Files, Codex Drops, Replays, and Master Keys from The Mythos.",
    theme: {
      palette: {
        bg: "#0B1220",
        panel: "#0E2A47",
        ink: "#E7D7AA",
        muted: "#A6B1C2",
        accent: "#CC8B65",
      },
      fonts: {
        heading: "Playfair Display",
        body: "Inter",
      },
    },
    hero: {
      headline: "The Mythos Vault. Where Knowledge Becomes Legacy",
      subheadline: "Access private teachings, frameworks, and client cases that decode the invisible patterns of power, love, and wealth.",
      background: "marble_noir_spotlight",
      ctas: [
        { label: "Access Drop", href: "#codex", style: "primary" },
        { label: "Book A Reset Session", href: "https://paystack.com/buy/1hr-indepth-consultation---40-yqbern", style: "ghost" },
      ],
    },
    sections: [
      {
        id: "case-files",
        kind: "cards",
        title: "Stories From The Mythos Reset",
        subtitle: "From Silent Battles To Sovereign Beings",
        items: [
          {
            tag: "Entrepreneurs",
            title: "Founder Identity Collapse",
            summary:
              "A scaling CEO carried doubt that bled into the boardroom. We rebuilt the operator within before touching the org chart.",
           
          },
          {
            tag: "Executives",
            title: "Executive With No Conviction",
            summary:
              "Facts without authority kept meetings indecisive. A new voice system created clarity, cadence, command.",
           
          },
          {
            tag: "Women In Power",
            title: "The High-Achieving Woman Who Couldnt Cry",
            summary:
              "Ambition masked grief. Standards and safety were rewritten; peace replaced performance.",
            
          },
          {
            tag: "Spiritual",
            title: "The Prophet Who Lost His Voice",
            summary:
              "Public certainty, private collapse. We restored alignment, rhythm, and rest before the mic returned.",
           
          },
        ],
        cta: { label: "Explore The Case Files", href: "/vault/cases" },
      },
      {
        id: "codex",
        kind: "downloads",
        title: "Codex Drops",
        subtitle: "Frameworks That Cut Deeper Than Therapy",
        items: [
          {
            title: "The Vetting Files Red Flag Decoder",
            description: "Spot the patterns behind charm, chemistry, and hidden chaos.",
            access: "premium",
            href: "https://paystack.com/buy/vetting-files-read-people-like-a-prophet-not-a-victim-yjfaov",
          },
          {
            title: "Finance Reset  Emotional Wealth Audit",
            description: "Trace money leaks to identity fractures and rewire decisions.",
            access: "1 on 1",
            href: "https://paystack.com/buy/the-financial-reset-session-wjaikf",
          },
          {
            title: "The Grandmaster's Code Strategic Life Laws",
            description: "64 chess-based laws for identity, business, and power.",
            access: "premium",
            href: "https://paystack.com/buy/grandmasters-code-64-chess-laws-of-life-oaorag",
          },
         
          
        ],
        ctas: [
          { label: "Access  Drop", href: "#codex", style: "primary" },
          { label: "Unlock  Codex", href: "/shop", style: "outline" },
        ],
      },
      {
        id: "replays",
        kind: "videos",
        title: "Vault Replays",
        subtitle: "Real Resets. Real Voices. Raw Breakthroughs.",
        items: [
          {
            title: "CEO TESTIMONIAL",
            thumb: vaultReplayFounder,
            video: "https://www.youtube.com/embed/Vbg28hs8Dl0",
            duration: "03:12",
          },
        ],
        cta: { label: "Watch Selected Replays", href: "/vault/replays" },
      },
      {
        id: "programs",
        kind: "coming-soon-cards",
        title: "Master Keys",
        subtitle: "Premium Programs For Permanent Identity Rewiring",
        note: "All Programs Are In Final Polishing. Join The Waitlist.",
        items: [
          {
            name: "The Mythos Reset Full System",
            teaser: "Identity  Emotion \ Legacy",
            coming_soon: true,
            waitlist_href: "/waitlist/mythos-reset",
          },
          {
            name: "The Vetting Files Masterclass",
            teaser: "Discernment In Love, Loyalty, And Life",
            coming_soon: true,
            waitlist_href: "/waitlist/vetting-files",
          },
          {
            name: "Finance Reset Sessions",
            teaser: "Money Clarity From The Roots Of Identity",
            coming_soon: true,
            waitlist_href: "/waitlist/finance-reset",
          },
          {
            name: "Codex Certification Sprint",
            teaser: "License And Teach The Mythos Systems",
            coming_soon: true,
            waitlist_href: "/waitlist/certification",
          },
        ],
        cta: { label: "Join The Waitlist", href: "/waitlist" },
      },
    ],
    final_cta: {
      headline: "You Can't Build An Empire With A Collapsing Identity.",
      subheadline: "Enter The Vault. Begin Your Reset. Or License The System.",
      buttons: [
        { label: "Get  Codex Drop", href: "#codex", style: "primary" },
        { label: "Book Your Private Reset", href: "https://paystack.com/buy/1hr-indepth-consultation---40-yqbern", style: "secondary" },
        { label: "Apply For Certification", href: "/contact", style: "outline" },
      ],
    },
  },
});

const buttonClassMap = {
  primary: "vault-btn vault-btn--primary",
  secondary: "vault-btn vault-btn--secondary",
  ghost: "vault-btn vault-btn--ghost",
  outline: "vault-btn vault-btn--outline",
};

const accessCopy = {
  free: "Free",
  "email-lock": "Email Lock",
  premium: "Premium",
};

const Vault = () => {
  const { page } = VAULT_PAGE;
  const [activeSection, setActiveSection] = useState(page.sections[0]?.id || "");

  useEffect(() => {
    document.title = page.title;
    const meta = document.querySelector("meta[name='description']");
    if (meta) {
      meta.setAttribute("content", page.meta_description);
    }
  }, [page.title, page.meta_description]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const sectionIds = page.sections.map((section) => section.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5, rootMargin: "-20% 0px -30% 0px" }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [page.sections]);

  const handleAnchorClick = useCallback((event, anchor) => {
    event.preventDefault();
    if (anchor.startsWith("#")) {
      setActiveSection(anchor.slice(1));
    }
    const target = document.querySelector(anchor);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const paletteStyle = useMemo(
    () => ({
      "--vault-bg": page.theme.palette.bg,
      "--vault-panel": page.theme.palette.panel,
      "--vault-ink": page.theme.palette.ink,
      "--vault-muted": page.theme.palette.muted,
      "--vault-accent": page.theme.palette.accent,
      "--vault-heading-font": page.theme.fonts.heading,
      "--vault-body-font": page.theme.fonts.body,
    }),
    [page.theme]
  );

  const renderButton = (cta) => {
    const className = buttonClassMap[cta.style] || buttonClassMap.primary;
    return (
      <a
        key={cta.label}
        href={cta.href}
        className={className}
        onClick={(event) => cta.href.startsWith("#") && handleAnchorClick(event, cta.href)}
      >
        {cta.label}
      </a>
    );
  };

  const renderSection = (section) => {
    switch (section.kind) {
      case "cards":
        return (
          <div className="vault-cards">
            {section.items.map((item) => (
              <a key={item.title} href={item.href} className="vault-card">
                <span className="vault-card__tag">{item.tag}</span>
                <h3 className="vault-card__title">{item.title}</h3>
                <p className="vault-card__summary">{item.summary}</p>
               
              </a>
            ))}
          </div>
        );
      case "downloads":
        return (
          <div className="vault-downloads">
            {section.items.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="vault-download"
                aria-label={`${item.title} (${accessCopy[item.access]})`}
              >
                <div className={`vault-pill vault-pill--${item.access}`}>{accessCopy[item.access] || item.access}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="vault-download__cta">Access \u2192</span>
              </a>
            ))}
          </div>
        );
      case "videos":
        return (
          <div className="vault-videos">
            {section.items.map((item) => (
              <article key={item.title} className="vault-video">
                <div
                  className="vault-video__media"
                  style={item.thumb ? { backgroundImage: `url(${item.thumb})` } : undefined}
                >
                  {item.video ? (
                    <iframe
                      src={item.video}
                      title={item.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                    />
                  ) : (
                    <span className="vault-video__placeholder" aria-hidden="true">
                      Video coming soon
                    </span>
                  )}
                  {item.duration && <span className="vault-video__duration">{item.duration}</span>}
                </div>
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        );
      case "coming-soon-cards":
        return (
          <div className="vault-programs">
            {section.items.map((item) => (
              <div key={item.name} className="vault-program">
                {item.coming_soon && <span className="vault-program__badge">Coming Soon</span>}
                <h3>{item.name}</h3>
                <p>{item.teaser}</p>
                <a href={item.waitlist_href} className="vault-btn vault-btn--primary vault-btn--slim">
                  Join Waitlist
                </a>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="vault" style={paletteStyle}>
      <div className={`vault-hero vault-hero--${page.hero.background}`}>
        <div className="vault-hero__content">
          <p className="vault-hero__eyebrow">The Vault</p>
          <h1>{page.hero.headline}</h1>
          <p className="vault-hero__lead">{page.hero.subheadline}</p>
          <div className="vault-hero__actions">
            {page.hero.ctas.map((cta) => renderButton(cta))}
          </div>
        </div>
      </div>

      <nav className="vault-subnav" aria-label="Vault sections">
        <ul>
          {page.sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={activeSection === section.id ? "is-active" : ""}
                onClick={(event) => handleAnchorClick(event, `#${section.id}`)}
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {page.sections.map((section) => (
        <section key={section.id} id={section.id} className="vault-section" aria-labelledby={`${section.id}-title`}>
          <div className="vault-section__header">
            <h2 id={`${section.id}-title`}>{section.title}</h2>
            {section.subtitle && <p className="vault-section__subtitle">{section.subtitle}</p>}
            {section.note && <p className="vault-section__note">{section.note}</p>}
          </div>
          {renderSection(section)}
          {section.cta && (
            <div className="vault-section__footer">
              {renderButton({ ...section.cta, style: section.cta.style || "secondary" })}
            </div>
          )}
          {Array.isArray(section.ctas) && section.ctas.length > 0 && (
            <div className="vault-section__footer">
              {section.ctas.map(renderButton)}
            </div>
          )}
        </section>
      ))}

      <section className="vault-final">
        <div className="vault-final__panel">
          <h2>{page.final_cta.headline}</h2>
          <p>{page.final_cta.subheadline}</p>
          <div className="vault-final__actions">
            {page.final_cta.buttons.map((button) =>
              renderButton(button)
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Vault;
