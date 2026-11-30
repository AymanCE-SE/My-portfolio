import { FaArrowDown, FaArrowRight, FaDownload } from "react-icons/fa";
import "../styles/Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            Full-stack developer <span aria-hidden="true">/</span> React + Django
          </p>
          <h1 className="hero-title">
            Hi, I’m <span className="gradient-text hero-name">Ayman Samir.</span>
            <br />
            I build useful web products.
          </h1>
          <p className="hero-description">
            I build fast, accessible applications that turn ideas into useful
            digital products, from thoughtful React interfaces to reliable
            Django backends.
          </p>
          <ul className="hero-stack" aria-label="Core technologies">
            <li>React</li>
            <li>Django</li>
            <li>PostgreSQL</li>
          </ul>
          <div className="hero-actions">
            <a href="#portfolio" className="btn-primary-custom">
              Explore selected work <FaArrowRight aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-secondary-custom">
              Let’s talk
            </a>
            <a
              href="/Ayman-Samir-Backend-Developer-CV.pdf"
              className="hero-cv-link"
              aria-label="Download CV as PDF"
              download
            >
              <span className="hero-cv-icon" aria-hidden="true">
                <FaDownload />
              </span>
              <span>Download CV</span>
              <span className="hero-cv-format" aria-hidden="true">PDF</span>
            </a>
          </div>
        </div>
      </div>
      <a href="#about" className="hero-scroll-cue">
        <span>Scroll to explore</span>
        <FaArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}
