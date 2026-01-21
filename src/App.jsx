import "./App.css";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="page">
      <div className="matrix-grid" />
      <div className="nebula" />

      <div className="layout">
        <nav className="nav">
          <div className="logo-mark">
            <div className="logo-spark" />
            <span>Swapneel Kishore</span>
          </div>

          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#projects">Work</a>
            <a href="#contact">Contact</a>
            <span className="pill">Bookings Open</span>
          </div>
        </nav>

        <Hero />
        <Services />
        <Projects />
        <Contact />
      </div>
    </div>
  );
}
