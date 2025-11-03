import React from "react";
import { media } from "../../images/assets";
import "./Home.css";

const Home = () => {
  const heroHighlights = [
    
  ];

  const mythosVideoSrc = media?.the_mythos || media?.mythos_video_2 || "/mythos_video_2.mp4";

  return (
    <div className="coaching-bg">
      <section className="hero-full hero-full--educate">
        <div className="hero-full__backdrop" aria-hidden="true" />
        <div className="wrap hero-content hero-content--video">
          <div className="hero-copy reveal">
            <h1 className="hero-copy__title">Welcome to The Mythos </h1>
            <p className="hero-copy__lead">
               Where Identity Becomes Infrastructure.
            </p>
            <p>
              Power without structure collapses. Influence without peace corrodes.
Here, we rebuild both.
            </p>
            <p>
              The Mythos exists for those who have achieved everything except stillness.
For founders, creators, and visionaries who no longer need motivation, only recalibration.
You don’t need more content. You need architecture.
            </p>
            <ul className="hero-copy__highlights">
              {heroHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="hero-copy__actions">
              <a className="btn hero-copy__cta" href="https://calendly.com/heyjoelmkariuki">Enter The Vault</a>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-media__glow" aria-hidden="true" />
            <video
              className="hero-media__video"
              src={mythosVideoSrc}
              playsInline
              autoPlay
              muted
              loop
              preload="auto"
            />
            <div className="hero-media__meta">
              <span className="hero-media__subtitle"></span>
            </div>
          </div>
        </div>
      </section>

      <section className="container section feature-split">
        <div
          className="feature-img"
          style={{ backgroundImage: media.img9899 ? `url(${media.img9899})` : undefined }}
        />
        <div className="feature-card">
          <h2 className="h2">The Voice Behind The Vault</h2>
          <p className="lead" style={{ color: "#e6eefc" }}>He Reconstructs Identity Into Legacy Systems</p>
          <p>
            Most coaches recycle emotions. Joel disarms illusions. Then rebuilds you through systemized precision.
            Where others hand you habits, he hands you frameworks. Where others inspire effort, he installs clarity.
            Where others help you survive the moment, he resets the identity creating the pattern.
          </p>
          <p>
            His work does not make people feel better. It makes people become better permanently. Since launching The
            Mythos, Joel has become a private strategist for leaders, founders, creatives, and spiritual thinkers
            navigating the quiet collapse of who they used to be.
          </p>
          <a className="btn btn-gradient mt" href="/contact">KEYNOTE</a>
        </div>
      </section>

      <section className="container section feature-split">
        <div className="feature-card">
          <h2 className="h2">The Mythos Architect</h2>
          <p className="lead" style={{ color: "#e6eefc" }}>Joel M Kariuki Is Not A Coach.</p>
          <p>
            He Is A Master Builder Of Emotional and Spiritual Infrastructure. Every leader reaches the fracture: the life
            they built no longer fits the version awakening. Joel steps into that fracture and forges a new internal OS.
          </p>
          <ul className="list">
            <li>Entrepreneurs reclaim clarity and rebuild income.</li>
            <li>Executives restructure presence and emotional precision.</li>
            <li>Creators rise from internal chaos into disciplined expression.</li>
          </ul>
          <p><strong>What sets him apart:</strong></p>
          <ul className="list">
            <li>He strips away illusions and names the hidden fracture.</li>
            <li>He engineers clarity into daily systems that never crack.</li>
            <li>He blends poetic depth with tactical precision, giving truth and tools.</li>
          </ul>
          <p>Joel does not simply guide. He forges.</p>
        </div>
        <div
          className="feature-img"
          style={{ backgroundImage: media.img1 ? `url(${media.img1})` : undefined }}
        />
      </section>

      <section className="container section feature-split">
        <div
          className="feature-img"
          style={{ backgroundImage: media.img9919 ? `url(${media.img9980})` : undefined }}
        />
        <div className="feature-card">
          <h2 className="h2">From The Silicon Valley Of Africa To The World</h2>
          <p className="lead" style={{ color: "#e6eefc" }}>
            Joel M Kariuki Is Rooted In Nairobi, But His Vision Is Global.
          </p>
          <p>
            From the Kenyan capital, he is building a movement to influence a billion people. His sessions are sanctuaries
            where untold stories are spoken, systems are rebuilt, and leaders emerge with power long buried.
          </p>
          <ul className="list">
            <li>He works where identity cracks, not where appearances shine.</li>
            <li>He makes transformation measurable and sustainable.</li>
            <li>He merges elegance and restraint with relentless truth.</li>
          </ul>
          <p>You have outgrown who you were. The question is whether you will step into who you must become.</p>
        </div>
      </section>

      <section className="identity-lane">
        <div className="container identity-shell">
          <nav className="identity-nav" aria-label="Explore the Mythos">
            {["Strategist", "Shop", "Keynote", "About"].map((label, i) => {
              const hrefs = ["/coaching", "/shop", "/shop", "/contact", "/about"];
              return (
                <a key={label} className="identity-nav__link" href={hrefs[i]}>
                  {label}
                </a>
              );
            })}
          </nav>

          <div className="identity-strip">
            {[
              { label: "Mythos Reset", image: media.img9969, href: "/mythosreset", overlay: "Private reset sessions" },
              { label: "Mythos Library", image: media.img9909, href: "https://paystack.shop/mythos-books", overlay: "Mythos Books" },
              { label: "Masterclasses", image: media.img9912, href: "/shop", overlay: "Courses & intensives" },
              { label: "Book Joel", image: media.img9970, href: "/contact", overlay: "Stage experiences" },
              { label: "About Joel", image: media.img9904, href: "/about", overlay: "Meet the architect" },
            ]
              .filter((c) => c.image)
              .map((card) => (
                <a key={card.label} className="identity-tile" href={card.href}>
                  <div
                    className="identity-tile__image"
                    style={{ backgroundImage: `url(${card.image})` }}
                  >
                    <span className="identity-tile__overlay">{card.overlay}</span>
                  </div>
                  <div className="identity-tile__footer">{card.label}</div>
                </a>
              ))}
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <h2 className="testimonials__title">What People Say</h2>
          <div className="testimonials__grid">
            {[
              {
                img: media.woman_3,
                quote: "Joel anchored our leadership reset with precision and calm authority.",
                name: "Amara Kioni",
                role: "Founder",
              },
              {
                img: media.james,
                quote: "The Mythos framework gave our studio systems that actually hold under pressure.",
                name: "Robert Wilson",
                role: "Creative Director",
              },
              {
                img: media.woman_2,
                quote: "Every session translated insight into disciplined rituals for my team.",
                name: "Aisha Makayla",
                role: "CEO",
              },
              {
                img: media.man_2,
                quote: "Joel has a way of naming truth that reorganises everything you build next.",
                name: "Philip Morgan",
                role: "Chairman",
              },
            ]
              .filter((t) => t.img)
              .map((t) => (
                <article key={t.name} className="testimonial-card">
                  <div
                    className="testimonial-card__image"
                    style={{ backgroundImage: `url(${t.img})` }}
                  />
                  <div className="testimonial-card__quote">{t.quote}</div>
                  <footer className="testimonial-card__footer">
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </footer>
                </article>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;


