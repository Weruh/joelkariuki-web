
import React, { useEffect, useCallback } from "react";
import { media } from "../../images/assets";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import './MythosReset.css'

const Booking = ({ heroImage = media.img9919 }) => {
  useEffect(() => {
    const cssId = "calendly-css";
    const jsId = "calendly-js";

    if (!document.getElementById(cssId)) {
      const link = document.createElement("link");
      link.id = cssId;
      link.rel = "stylesheet";
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.appendChild(link);
    }
    if (!document.getElementById(jsId)) {
      const script = document.createElement("script");
      script.id = jsId;
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const openCalendly = useCallback((url) => {
    if (window.Calendly && typeof window.Calendly.initPopupWidget === "function") {
      window.Calendly.initPopupWidget({ url });
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }, []);

  return (
    <div className="coaching-bg">
      <section className="container section">
        <HeroBanner
          className="booking-hero"
          image={heroImage}
          badge="Mythos Reset"
          title="Begin Your Mythos Reset"
          subtitle="This Isn't Coaching. It's The Reconstruction Of Who You Are Becoming."
          actions={[
            {
              id: "book-reset-hero",
              label: "Book Your Reset",
              onClick: () => openCalendly("https://calendly.com/heyjoelmkariuki"),
            },
          ]}
          overlay="deep"
        />
      </section>

      <section className="container section">
        <div className="section-gradient">
          <p className="prose-large">
            Pick your session. Book on Calendly. Secure payment on Paystack. Confirmation follows instantly.
          </p>
        </div>
      </section>

      <section className="container section">
        <div className="session-grid">
          <article className="session-card">
            <span className="badge"> <a href="https://paystack.com/buy/1hr-indepth-consultation---40-yqbern" > 60 Minutes</a></span>
            <h3 className="h3">1-Hour In-Depth Consultation</h3>
            <p> Rapid identity intervention.</p>
            <div className="actions">
              <a
                className="btn btn-pay"
                href="https://paystack.com/buy/1hr-indepth-consultation---40-yqbern"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOOK HERE
              </a>
            </div>
          </article>

          <article className="session-card">
            <span className="badge"> <a href="https://paystack.com/buy/2-hour-deep-dive-session--120-gjqddd">120 Minutes</a></span>
            <h3 className="h3">2-Hour Deep Dive</h3>
            <p>Full system recalibration.</p>
            <div className="actions">
              <a
                className="btn btn-pay"
                href="https://paystack.com/buy/2-hour-deep-dive-session--120-gjqddd"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOOK HERE
              </a>
            </div>
          </article>

          <article className="session-card">
            <span className="badge"><a href="https://paystack.com/buy/1-month-mentorship--4-x-90-minute-sessions-480-ijyvls" >4 × 90 Minutes</a></span>
            <h3 className="h3">90-Day Mythos Rebuild</h3>
            <p>Extended mentorship and architecture program.</p>
            <div className="actions">
              <a
                className="btn btn-pay"
                href="https://paystack.com/buy/1-month-mentorship--4-x-90-minute-sessions-480-ijyvls"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOOK HERE
              </a>
            </div>
          </article>

        </div>
      </section>

      <section className="container section">
        <div className="card">
          <h2 className="h2"> The Four Stages of the Reset</h2>
          <ol className="list">
            <li>Audit: We dissect the unseen patterns draining your clarity.</li>
            <li>Architecture: We rebuild your decision frameworks for power and peace.</li>
            <li>Alignment: We fuse your identity, money, and relationships into coherence.</li>
            <li>Activation: You leave with a system that runs itself, internally and externally.</li>
          </ol>
        </div>
      </section>
      <section className="container section">
        <div className="card">
          <h2 className="h2"> Results Clients Report</h2>
          <ol className="list">
            <li>
Mental clarity that silences chaos.
</li>
            <li>Emotional neutrality that protects power.
</li>
            <li>Financial focus that multiplies peace.
</li>
          
          </ol>
        </div>
      </section>

      <section className="container section">
        <div className="row space center">
          <button
            className="btn btn-gradient"
            onClick={() => openCalendly('https://calendly.com/heyjoelmkariuki')}
          >
            Book Your Reset
          </button>
          <a className="btn outline" href="/contact">
            FOR PHYSICAL SESSION
          </a>
        </div>
      </section>

      <section className="container section">
        <div className="section-gradient">
          <h3 className="h3">WhatsApp Fast Lane</h3>
          <p>Use WhatsApp for quick coordination.</p>
          <a className="btn btn-gradient" href="https://wa.me/254701318388" target="_blank" rel="noopener noreferrer">
            Open: 0701318388
          </a>
        </div>
      </section>

      <section className="container section faq">
        <h2 className="h2">FAQ</h2>
        <div className="grid-2">
          <details open>
            <summary>Do I pay before or after booking?</summary>
            <div className="small">Book first, then pay.</div>
          </details>
          <details>
            <summary>What if I need to reschedule?</summary>
            <div className="small">Allowed with 24-hour notice.</div>
          </details>
          <details>
            <summary>Where do sessions happen?</summary>
            <div className="small">Secure video link sent after booking.</div>
          </details>
          <details>
            <summary>What should I prepare?</summary>
            <div className="small">One core goal and the top three blockers.</div>
          </details>
        </div>
      </section>
    </div>
  );
};

export default Booking;
