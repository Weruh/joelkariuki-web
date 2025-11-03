import React from "react";
import { media } from "../../images/assets";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import "./Shop.css";

const ProductCard = ({ title, description, image, href, cta, status = "available" }) => {
  const isAvailable = status === "available";
  const actionLabel = cta || (isAvailable ? "View Details" : "Coming Soon");

  return (
    <article className="product-card">
      <div
        className="product-img"
        style={{ backgroundImage: `url(${image})` }}
        role="img"
        aria-label={title}
      />
      <h3 className="h3">{title}</h3>
      <p>{description}</p>
      {isAvailable ? (
        <a className="btn btn-gradient" href={href}>
          {actionLabel}
        </a>
      ) : (
        <span className="btn btn-gradient disabled" aria-disabled="true">
          {actionLabel}
        </span>
      )}
    </article>
  );
};

const ProductSection = ({ id, title, badge, products }) => (
  <section className="container section" id={id}>
    <h2 className="h2">
      {title}
      {badge && <span className="badge">{badge}</span>}
    </h2>
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.title} {...product} />
      ))}
    </div>
  </section>
);

const books = [

  {
    title: "Mythos Prayer: Speak What Rewires the Spirit",
    description:
      "When language fails, spirit speaks. The Mythos Prayer is for the spiritually alert, emotionally heavy, and silently awakening",
    image: media.book_embrace || media.book_1,
    href: "https://paystack.com/buy/mythos-prayer-speak-what-rewires-the-spirit-dxyird",
    cta: "9.99 USD",
  },
  {
    title: "Vetting Files: Read People Like a Prophet, Not a Victim",
    description:
      " The Vetting Files is your survival guide for love, business, and identity in a world full of performance.",
    image: media.book_want || media.book_2,
    href: "https://paystack.com/buy/vetting-files-read-people-like-a-prophet-not-a-victim-yjfaov",
    cta: "9.99 USD",
  },
  {
    title: "Grandmaster’s Code: 64 Chess Laws of Life",
    description:
      "The Grandmaster’s Code reveals 64 chess‑inspired laws that govern power, identity, relationships, and wealth.",
    image: media.book_unapologetic || media.book_3,
    href: "",
    cta: "Coming soon",
  },
];

const masterclasses = [
  {
    title: " AI Income Architecture Masterclass",
    description:
      "Automate your income Learn how to use artificial intelligence to design systems that create, market, and sell on autopilot.",
    image: media.ai_masterclass || media.img9915,
    status: "comingSoon",
  },
  {
    title: "The Human-AI Power Equation",
    description:
      "Stay relevant in the age of intelligent machines.Master emotional strategy, leadership, and decision-making that outperform automation.",
    image: media.all_blue || media.img9913,
    status: "comingSoon",
  },
  {
    title: "The Finance Reset Sessions",
    description:
      "Rebuild your financial identity from the inside out.Master emotional safety with wealth, investment decision frameworks, and income psychology for the AI era.",
    image: media.reset || media.img9917,
    status: "comingSoon",
  },
];

const programs = [
  {
    title: "The Mythos Identity Reset (Flagship)",
    description:
      "A complete re-engineering of identity, clarity, discipline, and storytelling for high-performing founders.",
    image: media.creek || media.img9978,
    status: "comingSoon",
  },
  {
    title: "Public Speaking ",
    description:
      "Design voice, silence, and posture as levers. Codify charisma into a repeatable, scalable asset.",
    image: media.public_img || media.img9921,
    status: "comingSoon",
  },
  {
    title: "Business Systems For High Performers",
    description:
      "Operational frameworks that turn ambition into predictable outcomes across life and business.",
    image: media.models || media.img9922,
    status: "comingSoon",
  },
];

const heroHighlights = [
  "Boutique publishing house",
  "Conversion-grade storytelling",
  "Implementation-first curriculum",
];

const Shop = () => {
  return (
    <div className="shop-bg">
      <section className="container section">
        <HeroBanner
          className="shop-hero"
          image={media.img9904}
          badge="Shop"
          title="Books, Masterclasses & Flagship Programs"
          subtitle="Precision-built assets for creators, founders, and polymaths who refuse ordinary trajectories."
          bullets={heroHighlights}
          overlay="soft"
        />
      </section>

      <section className="container section">
        <div className="section-gradient luxe-intro">
          <h2 className="h3">Crafted For Lasting Transformation</h2>
          <p>
            Each release is designed to shift identity, sharpen discipline, and install systems that endure long after the inspiration fades.
          </p>
          <p>
            Expect elevated design, tested frameworks, and an obsessive dedication to clarity. This is curriculum for those engineering their next evolution.
          </p>
        </div>
      </section>

      <ProductSection id="books" title="Books" products={books} />

      <ProductSection
        id="masterclasses"
        title="Masterclasses"
        badge="Coming Soon"
        products={masterclasses}
      />

      <ProductSection
        id="programs"
        title="Programs"
        badge="Coming Soon"
        products={programs}
      />

      <section className="container section">
        <div className="card prose-large testimonial">
          <span className="badge">Testimonial</span>
          <blockquote className="quote">
            "This work did not hype me up; it rebuilt me. In ninety days I moved from scattered effort to disciplined execution. The Mythos Reset is engineering, not motivation."
          </blockquote>
          <div className="small muted">A.K., Founder &amp; Creative Director</div>
        </div>
      </section>
    </div>
  );
};

export default Shop;
