import "./FeaturedSponsors.css";

import bmw from "../assets/s1.png";
import redbull from "../assets/s5.png";

export default function FeaturedSponsors() {
  return (
    <section className="featured-section" id="featured-sponsors">
      <div className="featured-header">
        <div className="line"></div>
        <h2>FEATURED PARTNERS</h2>
        <div className="line"></div>
      </div>

      <div className="featured-grid">

        {/* RED BULL */}
        <div className="hero-sponsor-card">
          <span className="main-badge">
            TITLE SPONSOR
          </span>

          <img
            src={redbull}
            alt="Red Bull"
            className="main-logo"
          />

          <div>
            <div className="main-text">
              <span>CREATE.</span>
              <span>COMPETE.</span>
              <span>CONQUER.</span>
            </div>

            <p className="sponsor-name">
              RED BULL
            </p>
          </div>
        </div>

        {/* BMW */}
        <div className="hero-sponsor-card">
          <span className="main-badge">
            MAIN SPONSOR
          </span>

          <img
            src={bmw}
            alt="BMW"
            className="main-logo"
          />

          <div>
            <div className="main-text">
              <span>FAST.</span>
              <span>POWERFUL.</span>
              <span>RELIABLE.</span>
            </div>

            <p className="sponsor-name">
              BMW MOTORRAD
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
