import "./Hero.css";
import MagicRings from "./MagicRings";

export default function Hero() {
  return (
    <section className="hero">

      {/* CHANGED FROM hero-left TO hero-content */}
      <div className="hero-content">
        <h1>
          Partner With
          <br />
          The Future
        </h1>

        <p>
          Connect your brand with thousands of students,
          innovators and future leaders.
        </p>

        <div className="hero-buttons">
          <button>Become Sponsor</button>
          <button>Download Brochure</button>
        </div>
      </div>

      <div className="hero-right">
        <MagicRings />
      </div>

    </section>
  );
}