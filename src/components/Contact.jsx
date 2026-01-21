import { Mail, Phone, Sparkles } from "lucide-react";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section-header">
        <div>
          <p className="hero__badge">
            <span className="badge-dot" /> Let's build
          </p>
          <h2 className="section-title">Ready for a cinematic launch?</h2>
          <p className="section-subtitle">
            Tell me about the product, the vibe, and the outcome you want. I'll respond within 24 hours with a plan.
          </p>
        </div>
        <span className="pill">Limited slots</span>
      </div>

      <div className="contact-panel">
        <div className="contact-grid">
          <div className="contact-item">
            <div className="icon">
              <Mail size={18} />
            </div>
            <div>
              <strong>Email</strong>
              <p className="section-subtitle" style={{ margin: 0 }}>swapneelkishore8@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="icon">
              <Phone size={18} />
            </div>
            <div>
              <strong>Call</strong>
              <p className="section-subtitle" style={{ margin: 0 }}>+91 6201881725</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="icon">
              <Sparkles size={18} />
            </div>
            <div>
              <strong>Engagement</strong>
              <p className="section-subtitle" style={{ margin: 0 }}>End-to-end builds, or motion-only revamps.</p>
            </div>
          </div>
        </div>

        <div className="hero__cta">
          <a href="mailto:swapneelkishore8@gmail.com" className="btn-primary">
            Start a project
          </a>
          <a href="#hero" className="btn-ghost">
            Back to top
          </a>
        </div>
      </div>
    </section>
  );
}
