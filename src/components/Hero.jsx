import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="section hero" id="hero">
      <div className="hero__content">
        <div className="hero__badge">
          <span className="badge-dot" />
          Animated web experiences crafted for modern brands
        </div>

        <motion.h1
          className="hero__title"
          initial="hidden"
          animate="show"
          variants={variants}
          transition={{ duration: 0.8 }}
        >
          Swapneel <span className="highlight">Kishore</span>
        </motion.h1>

        <p className="hero__subtitle">
          Full-stack engineer building cinematic, 3D-inspired websites and AI-powered products.
          I merge delightful motion with reliable engineering for founders, creators, and bold teams.
        </p>

        <div className="hero__cta">
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            href="#contact"
            className="btn-primary"
          >
            Book a Project <ArrowRight size={18} />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            href="#projects"
            className="btn-ghost"
          >
            View Showreel
          </motion.a>
        </div>

        <div className="hero__stats">
          {["12+ Brands Scaled", "40+ Projects Delivered", "98% Client Happiness"].map(
            (label) => (
              <div className="stat-card" key={label}>
                <p className="stat-value">{label.split(" ")[0]}</p>
                <p className="stat-label">{label.replace(/^[^ ]+\s*/, "")}</p>
              </div>
            )
          )}
        </div>
      </div>

      <motion.div
        className="holo-card"
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        <div className="holo-core" />
        <div className="holo-lines" />
        <div className="orbit-ring">
          <span className="orbiting-chip" />
        </div>
        <div className="holo-planet" />
        <div className="hero__panel-text">
          <div className="hero__panel-title">Realtime 3D • WebGL-ready • Fast</div>
          <p className="hero__subtitle" style={{ maxWidth: "520px" }}>
            Layered neon glows, parallax depth, and interactive motion built with React and Framer Motion.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
