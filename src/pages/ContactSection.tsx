import { useEffect, useRef, useState } from "react";

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (formRef.current) observer.observe(formRef.current);

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div ref={sectionRef} className="fade-in">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Contact</span>
          </div>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-subtitle">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        <div className="contact-grid">
          {/* Info side */}
          <div className="fade-in-left" ref={(el) => {
            if (el) {
              const observer = new IntersectionObserver(
                (entries) => {
                  entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add("visible");
                  });
                },
                { threshold: 0.1 }
              );
              observer.observe(el);
            }
          }}>
            <div className="contact-info">
              <p className="contact-text">
                I'm always open to discussing new projects, creative ideas, or opportunities 
                to be part of something exciting. Feel free to reach out through any channel below.
              </p>

              <div className="contact-methods">
                <a href="mailto:raditya@email.com" className="contact-method">
                  <div className="contact-method-icon">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <span className="contact-method-label">Email</span>
                    <span className="contact-method-value">raditya@email.com</span>
                  </div>
                </a>

                <a href="#" className="contact-method">
                  <div className="contact-method-icon">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <span className="contact-method-label">Location</span>
                    <span className="contact-method-value">Indonesia</span>
                  </div>
                </a>

                <a href="#" className="contact-method">
                  <div className="contact-method-icon">
                    <span className="material-symbols-outlined">link</span>
                  </div>
                  <div>
                    <span className="contact-method-label">LinkedIn</span>
                    <span className="contact-method-value">linkedin.com/in/raditya</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Form side */}
          <div ref={formRef} className="fade-in-right">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Name</label>
                  <input
                    id="name"
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  type="text"
                  className="form-input"
                  placeholder="What is this about?"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  className="form-textarea"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <button type="submit" className="btn-submit">
                {submitted ? (
                  <>
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                      check_circle
                    </span>
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                      send
                    </span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
