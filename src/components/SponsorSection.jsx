import bmw from "../assets/s1.png";
import redbull from "../assets/s5.png";
import easemytrip from "../assets/s12.png";

import studcops from "../assets/s6.png";
import gdx from "../assets/s9.png";
import amul from "../assets/s13.png";
import whiteheaven from "../assets/s14.png";
import lasertag from "../assets/s3.png";
import metalspace from "../assets/s2.png";

export default function SponsorsSection() {
  const sponsors = [
    studcops,
    gdx,
    amul,
    whiteheaven,
    lasertag,
    metalspace,
  ];

  return (
    <section className="sponsors-section">
      {/* <h2 className="section-title">SPONSORS</h2> */}

      {/* Title Sponsors */}
      {/* <div className="title-sponsors-row"> */}

        {/* <div className="sponsor-box">
          <p>TITLE SPONSOR</p>
          <img src={redbull} alt="" />
        </div> */}

        {/* <div className="sponsor-box main-sponsor">
          <p>MAIN SPONSOR</p>
          <img src={bmw} alt="" />
        </div> */}

        {/* <div className="sponsor-box">
          <p>TITLE SPONSOR</p>
          <img src={easemytrip} alt="" />
        </div> */}

      {/* </div> */}

      <div className="divider" />

      <div className="section-header">
        <div className="line"></div>
        <h3 className="our-sponsors">
          OUR SPONSORS
          </h3>
          <div className="line"></div>
          </div>

      <div className="sponsors-grid">
        {sponsors.map((logo, index) => (
          <div key={index} className="grid-card">
            <img src={logo} alt="" />
          </div>
        ))}
      </div>
    </section>
  );
}