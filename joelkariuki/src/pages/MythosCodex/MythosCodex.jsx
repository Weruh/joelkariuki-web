import React from "react";
import { media } from "../../images/assets.js";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import './MythosCodex.css'

const MythosCodex = ({ heroImage = media.img9919 }) => {
  const posts = [
    {
      type: "Essay",
      title: "Introducing The Mythos Identity Reset",
      body: [
        "Most coaching fails because it focuses on behavior while ignoring identity. You can change habits for a week, but if your sense of self remains unchanged, you will collapse back into the old pattern.",
        "The Mythos Identity Reset works differently. It identifies where your self-perception is fractured, rewrites the narrative, and rebuilds systems around the new identity. The result is not a temporary burst of motivation, but a permanent shift.",
      ],
    },
    {
      type: "Essay",
      title: "Presence Is A System",
      body: [
        "Presence is not charisma. It is not a mood. It is a system you run the way an operating system runs a computer. It can be engineered through language, voice, and deliberate silence.",
        "Once you design presence as a repeatable system, rooms stop testing you — they start yielding to you.",
      ],
    },
    {
      type: "Letter",
      title: "Letters From Lake Como",
      body: [
        "At Lake Como, I watched how elegance changes decision-making. Elegance is not decoration — it’s restraint. It is choosing fewer, cleaner, sharper moves when others drown in noise.",
        "The lesson: restraint builds power. Elegance isn’t softness — it’s precision.",
      ],
    },
  ];

  return (
    <div className="coaching-bg">
      <section className="container section">
        <HeroBanner
          className="booking-hero"
          image={heroImage}
          badge="Codex"
          title="Mythos Codex"
          subtitle="Inside The Mind That Rewires Destiny"
          overlay="soft"
        />
      </section>

      <section className="container section">
        <div className="grid-3">
          {posts.map((p) => (
            <article key={p.title} className="card prose">
              <div className="small muted">{p.type}</div>
              <h2 className="h3">{p.title}</h2>
              {p.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MythosCodex;
