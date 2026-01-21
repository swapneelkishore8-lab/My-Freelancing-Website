const projects = [
  {
    title: "Vortex SaaS Dashboard",
    desc: "Realtime analytics cockpit with holographic cards, animated gradients, and API-driven metrics.",
    year: "2024",
    tags: ["React", "Framer Motion", "WebSockets"],
  },
  {
    title: "Aurora Studio Site",
    desc: "Portfolio with cinematic hero, parallax layers, and WebGL-inspired lighting across sections.",
    year: "2024",
    tags: ["3D UI", "GSAP", "Accessibility"],
  },
  {
    title: "Neon Commerce",
    desc: "Headless storefront with immersive product reveals, AI search, and checkout flows that convert.",
    year: "2025",
    tags: ["Shopify", "Next.js", "AI Search"],
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-header">
        <div>
          <p className="hero__badge">
            <span className="badge-dot" /> Featured Work
          </p>
          <h2 className="section-title">High-impact builds</h2>
          <p className="section-subtitle">
            Each launch blends motion, depth, and performance—designed to feel premium on every device.
          </p>
        </div>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <div className="project-meta">
              <span>{project.year}</span>
              <span>—</span>
              <span>Interactive</span>
            </div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.desc}</p>
            <div className="tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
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
