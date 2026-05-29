// Proj1.jsx
import React from "react";
import { SiSololearn } from "react-icons/si";
function Proj1() {
  return (
    <div className="company-box">
      <img
        // src="/pictos/mano1.jpg"
        // alt="IT Company"
        // className="hero-image"
      />
      <h3>ManojAlx.ai</h3>
      <p className="subtitle">
        Empowering businesses with Artificial Intelligence,
        Cloud Technology, and Smart Digital Solutions.
      </p>
      <button className="btn primary-btn">
        <SiSololearn />
Learn More
      </button>
    </div>
  ); 
}
export default Proj1;