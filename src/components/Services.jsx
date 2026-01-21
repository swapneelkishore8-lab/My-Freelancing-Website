import { Sparkles } from "lucide-react";

const services = [
  {
    title: "3D / Motion Web",
    desc: "Parallax worlds, WebGL-inspired lighting, buttery smooth interactions.",
    tags: ["Framer Motion", "React", "Micro-animations"],
  },
  {
    title: "AI Chat & Automation",
    desc: "Production-grade chatbots, lead capture flows, and workflow automation.",
    tags: ["OpenAI / Gemini", "Groq", "CRM Hooks"],
  },
  {
    title: "Full-Stack Launch",
    desc: "From design system to deployment with secure APIs and fast pages.",
    tags: ["Next.js", "Node / Express", "Supabase"],
  },
  {
    title: "E-commerce Experience",
    desc: "Conversion-focused stores with 3D product reveals and smart search.",
    tags: ["Shopify Headless", "Animations", "Analytics"],
  },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="section-header">
        <div>
          <p className="hero__badge">
            <span className="badge-dot" /> Services
          </p>
          <h2 className="section-title">What I build</h2>
          <p className="section-subtitle">
            Premium interactive experiences that feel alive, deliver results, and are engineered for reliability.
          </p>
        </div>
        <span className="pill">3D-first mindset</span>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.title}>
            <div className="icon">
              <Sparkles size={18} />
            </div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <div className="chips">
              {service.tags.map((tag) => (
                <span className="chip" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
