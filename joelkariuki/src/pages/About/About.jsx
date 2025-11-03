import React from "react";
import { media } from "../../images/assets";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import "./About.css"

const About = () => {
  return (
    <div className="about-bg" id="about">
      <section className="container section">
        <HeroBanner
          className="about-hero"
          image={media.img9966}
          badge="About"
          title="About Joel M Kariuki"
          subtitle="Joel M Kariuki Does Not Motivate. He Reconstructs."
          align="left"
          overlay="soft"
        />
      </section>

      <section className="container section about-grid">
        <div className="prose prose-large">
          <p>Most coaches hand out routines. Joel disarms illusions. Where others sell performance, he exposes the script beneath it identity.</p>
          <p>He operates where confusion collapses. His framework aligns discipline, decision, and design so success becomes structural, not seasonal.</p>

          <div className="divider" />

          <h2 className="h2">What I Do</h2>
          <p>I work with high-performers, leaders, entrepreneurs, and visionaries who have outgrown who they were and must become who their future requires.</p>
          <p>My process is not inspiration. It is precision and discipline.</p>
          <ul className="list">
            <li>I mirror your pain without judgment.</li>
            <li>I expose the blind spots that keep you in cycles.</li>
            <li>I design systems that sustain transformation long after the session ends.</li>
          </ul>
          <p>Where others give quick fixes, I deliver an identity-level reset.</p>

          <div className="divider" />

          <h2 className="h2">Why It Matters</h2>
          <p>The cost of staying the same is higher than the fear of change. Many live between clarity and confusion, discipline and distraction.</p>
          <p>I align vision with systems. I match ambition with discipline. Result:</p>
          <ul className="list">
            <li>You stop repeating cycles.</li>
            <li>You live as the person your future demands.</li>
            <li>You build a life that is powerful, precise, and yours.</li>
          </ul>
        </div>

        <aside className="tilt-stack">
          <div className="tilt-card tilt-1">
            <img src={media.img1} alt="Joel portrait" />
          </div>
          <div className="tilt-card tilt-2">
            <img src={media.img9983} alt="Session" />
          </div>
        </aside>
      </section>
   

      <section className="container section about-grid">
        <div className="prose prose-large">
          <h2 className="h2">What Sets Me Apart</h2>
          <ul className="list">
            <li><strong>Poetic Mythos:</strong> Soul first, strategy second.</li>
            <li><strong>Disciplined Elegance:</strong> Timeless aesthetics. Precise systems.</li>
            <li><strong>Global Vision:</strong> Built for the individual and the empire.</li>
          </ul>

          <div className="divider" />

          <h2 className="h2">A Final Word</h2>
          <p>If you are here, you have outgrown who you were. The discomfort is proof you are ready.</p>
          <p>I work with those who refuse to play small. Those who build a Mythos.</p>
          <a className="btn mt" href="/contact">Book Your Session</a>
        </div>
        <div />
      </section>
    </div>
  );
};

export default About;
