import React, {
  useCallback,
  useMemo,
  useRef,
  useState,
  useEffect,
} from "react";
import { createPortal } from "react-dom";
import { media } from "../../images/assets";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import "./Contact.css";

const CONTACT_ENDPOINT = "https://formsubmit.co/heyjoelmkariuki@gmail.com";

const ToastPortal = ({ message, onClose }) => {
  if (!message || typeof document === "undefined") return null;
  return createPortal(
    <div
      role="status"
      aria-live="polite"
      onClick={onClose}
      title="Click to dismiss"
      style={{
        position: "fixed",
        top: 16,
        left: "50%",
        transform: "translateX(-50%)",
        maxWidth: "92vw",
        background: "rgba(0,0,0,0.9)",
        color: "#fff",
        padding: "12px 16px",
        borderRadius: 10,
        boxShadow: "0 8px 30px rgba(0,0,0,0.45)",
        zIndex: 2147483647,
        cursor: "pointer",
        backdropFilter: "blur(4px)",
      }}
    >
      {message}
    </div>,
    document.body
  );
};

const Contact = ({
  ok = false,
  errors = [],
  initialForm = {},
  heroImage = media.img9916,
}) => {
  const [form, setForm] = useState({
    name: initialForm.name || "",
    email: initialForm.email || "",
    interest: initialForm.interest || "General Inquiry",
    message: initialForm.message || "",
  });
  const [hiName, setHiName] = useState("");
  const [hiMsg, setHiMsg] = useState("");

  const [popupMsg, setPopupMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(toastTimerRef.current), []);

  const showPopup = (msg) => {
    setPopupMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setPopupMsg(""), 3000);
  };

  const calendlyUrl = useMemo(() => "https://calendly.com/heyjoelmkariuki", []);
  const icons = useMemo(
    () => ({
      instagram: media.instagram_icon,
      tiktok: media.tiktok_icon,
      linkedin: media.linkedin_icon,
      youtube: media.youtube_icon,
    }),
    []
  );

  const openCalendly = useCallback(() => {
    if (typeof window !== "undefined") {
      window.open(calendlyUrl, "_blank", "noopener,noreferrer");
    }
  }, [calendlyUrl]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const postForm = async (payload) => {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: new URLSearchParams(payload).toString(),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json().catch(() => ({}));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      await postForm({
        _subject: `Contact: ${form.interest} — ${form.name}`,
        name: form.name,
        email: form.email,
        interest: form.interest,
        message: form.message,
        source: "contact-form",
        _template: "table",
        _captcha: "false",
      });
      setForm({
        name: "",
        email: "",
        interest: "General Inquiry",
        message: "",
      });
      showPopup("✅ Message sent successfully.");
    } catch (err) {
      console.error(err);
      showPopup("❌ Failed to send. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleHiSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const name = hiName.trim();
    const msg = hiMsg.trim();
    if (!name || !msg) return;

    setSubmitting(true);
    try {
      await postForm({
        _subject: `Hi Message from ${name}`,
        name,
        message: msg,
        source: "hi-wall",
        _template: "table",
        _captcha: "false",
      });
      setHiName("");
      setHiMsg("");
      showPopup("✅ Your message was sent.");
    } catch (err) {
      console.error(err);
      showPopup("❌ Failed to send. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="coaching-bg">
      <section className="container section">
        <HeroBanner
          className="contact-hero"
          image={heroImage}
          badge="Contact"
          title="Get In Touch With Joel M Kariuki"
          subtitle="Choose the channel that fits you best. Whether you're ready to book, discuss collaboration, or just say hi—this is the place."
          actions={[
            {
              id: "contact-hero-book",
              label: "Book Your Reset",
              onClick: openCalendly,
            },
          ]}
          align="left"
          overlay="deep"
        />
      </section>

      <section className="container section contact-grid">
        <div className="contact-card">
          <h3 className="h3">Contact Information</h3>
          <ul className="list">
            <li>
              Email:{" "}
              <a className="link" href="mailto:booking@joelkariuki.com">
                booking@joelkariuki.com
              </a>
            </li>
            <li>
              Phone/WhatsApp:{" "}
              <a
                className="link"
                href="https://wa.me/254701318388"
                target="_blank"
                rel="noopener noreferrer"
              >
                +254701318388 +254792839504
              </a>
            </li>
            <li>
              <button className="btn btn-gradient mt" onClick={openCalendly}>
                Go To Booking
              </button>
            </li>
            <li className="small">
              Social:
              <div
                className="social-icons"
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "center",
                  marginTop: 6,
                }}
              >
                {icons.instagram && (
                  <a
                    href="https://instagram.com/joelmkariuki"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <img
                      src={icons.instagram}
                      alt="Instagram"
                      width="24"
                      height="24"
                    />
                  </a>
                )}
                {icons.tiktok && (
                  <a
                    href="https://tiktok.com/@joelmkariuki"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                  >
                    <img
                      src={icons.tiktok}
                      alt="TikTok"
                      width="24"
                      height="24"
                    />
                  </a>
                )}
                {icons.linkedin && (
                  <a
                    href="https://linkedin.com/in/joelmkariuki"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <img
                      src={icons.linkedin}
                      alt="LinkedIn"
                      width="24"
                      height="24"
                    />
                  </a>
                )}
                {icons.youtube && (
                  <a
                    href="https://youtube.com/@joelmkariuki"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                  >
                    <img
                      src={icons.youtube}
                      alt="YouTube"
                      width="24"
                      height="24"
                    />
                  </a>
                )}
              </div>
            </li>
          </ul>
        </div>

        <div className="contact-card">
          {ok && <p className="ok">Thanks — your message is in.</p>}
          {Array.isArray(errors) && errors.length > 0 && (
            <ul className="errors">
              {errors.map((e, i) => (
                <li key={`err-${i}`}>{e}</li>
              ))}
            </ul>
          )}

          <form
            id="contact-form"
            className="grid-2"
            onSubmit={handleSubmit}
            action={CONTACT_ENDPOINT}
            method="POST"
            noValidate
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <div>
              <label className="label" htmlFor="name">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="label" htmlFor="email">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="span-2">
              <label className="label" htmlFor="interest">
                Message / Inquiry Type
              </label>
              <select
                id="interest"
                name="interest"
                value={form.interest}
                onChange={handleChange}
                required
              >
                <option value="Keynotes">Keynotes</option>
                <option value="Masterclass">Masterclass</option>
                <option value="Mentoring">Mentoring</option>
                <option value="Podcast">Podcast</option>
                <option value="Certification">Certification</option>
              </select>
            </div>
            <div className="span-2">
              <label className="label" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <div className="row end span-2">
              <button
                className="btn btn-gradient"
                type="submit"
                disabled={submitting}
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="container section">
        <div className="hi-wall">
          <h3 className="h3">Just Say Hi</h3>
          <p className="small">
            Not ready to book? Leave a message — your words still matter.
          </p>
          <form
            className="row gap"
            onSubmit={handleHiSubmit}
            action={CONTACT_ENDPOINT}
            method="POST"
            noValidate
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input
              id="hi-name"
              name="name"
              placeholder="First name"
              value={hiName}
              onChange={(e) => setHiName(e.target.value)}
              required
            />
            <input
              id="hi-msg"
              name="message"
              placeholder="Your message"
              value={hiMsg}
              onChange={(e) => setHiMsg(e.target.value)}
              required
            />
            <button className="btn btn-pay" type="submit" disabled={submitting}>
              {submitting ? "Sending..." : "Say Hi"}
            </button>
          </form>
        </div>
      </section>

      <ToastPortal message={popupMsg} onClose={() => setPopupMsg("")} />
    </div>
  );
};

export default Contact;

