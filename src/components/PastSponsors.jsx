import "./PastSponsors.css";

import redbull from "../assets/s5.png";
import bmw from "../assets/s1.png";
import studcops from "../assets/s6.png";
import gdx from "../assets/s9.png";
import lasertag from "../assets/s3.png";
import easemytrip from "../assets/s12.png";
import { motion } from "framer-motion";

const logos = [
  redbull,
  bmw,
  studcops,
  gdx,
  lasertag,
  easemytrip,
];

export default function PastSponsors() {
  return (
    <section className="past-sponsors">
      <div className="section-header">
        <div className="line"></div>
        <h2>PAST SPONSORS</h2>
        <div className="line"></div>
        </div>

      <div className="logo-slider">
        <div className="logo-track">
          {[...logos, ...logos].map((logo, i) => (
            <div className="logo-item" key={i}>
              <img src={logo} alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}