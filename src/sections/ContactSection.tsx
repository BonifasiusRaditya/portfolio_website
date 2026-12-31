import { useState, type FormEvent } from "react";
import ContactIcon from "../components/ContactIcon";
import Icon from "../components/Icon";
import SectionHeader from "../components/SectionHeader";
import { sectionIndex } from "../data/navigation";
import { contactLinks, profile } from "../data/profile";
import "./ContactSection.css";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;

const STATUS_MESSAGE: Record<Exclude<Status, "idle" | "sending">, string> = {
  sent: "Thanks! Your message has been sent — I'll get back to you soon.",
  mailto: "Your email app has been opened with the message pre-filled. Just hit send.",
  error: `Something went wrong. Please try again or email me directly at ${profile.email}.`,
};

export default function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!ENDPOINT) {
      const body = `${message}\n\n— ${name} (${email})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message, _replyto: email, _subject: subject }),
      });
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section container" aria-labelledby="contact-title">
      <SectionHeader
        id="contact"
        index={sectionIndex("/contact")}
        label="Contact"
        title={
          <>
            Let's <em>work together.</em>
          </>
        }
        lede="Open to opportunities in AI engineering, LLM systems, automation and research collaboration. The quickest way to reach me is email — or send a message right here."
      />

      <div className="contact-grid">
        <ul className="contact-list">
          {contactLinks.map((link) => {
            const content = (
              <>
                <span className="contact-icon">
                  <ContactIcon kind={link.kind} />
                </span>
                <span className="contact-text">
                  <span className="contact-label">{link.label}</span>
                  <span className="contact-value">{link.value}</span>
                </span>
                {link.href && <Icon name="arrow_outward" className="contact-arrow" />}
              </>
            );
            const external = link.href?.startsWith("http");
            return (
              <li key={link.kind}>
                {link.href ? (
                  <a
                    href={link.href}
                    className="contact-item"
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {content}
                  </a>
                ) : (
                  <div className="contact-item">{content}</div>
                )}
              </li>
            );
          })}
        </ul>

        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="contact-form-title">// Send a message</p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your name" maxLength={100} required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                maxLength={150}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="contact-subject">Subject</label>
            <input id="contact-subject" name="subject" type="text" placeholder="What is this about?" maxLength={150} required />
          </div>
          <div className="form-group">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              placeholder="Tell me about the role, project or idea…"
              maxLength={5000}
              required
            />
          </div>

          <button type="submit" className="btn btn--primary btn--block" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send Message"}
            <Icon name="send" />
          </button>

          <p className={`form-status${status === "error" ? " form-status--error" : ""}`} role="status" aria-live="polite">
            {status !== "idle" && status !== "sending" ? STATUS_MESSAGE[status] : ""}
          </p>
        </form>
      </div>
    </section>
  );
}
