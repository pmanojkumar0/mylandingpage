import React from "react";
import Proj1 from "./components/Proj1";
import "./App.css";
import { FaPhoneAlt, FaMailchimp, FaReact } from "react-icons/fa";
import { FaMapLocationDot, FaServicestack } from "react-icons/fa6";
import { SiStartrek } from "react-icons/si";
import { MdOutlineLightbulb } from "react-icons/md";
function App() {
  return (
    <div className="app-wrapper">
      <nav className="navbar">
        <div className="logo"><FaReact />ManojAlx.ai</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#solutions">Solutions</a></li>
          <li><a href="#contacts">Contacts</a></li>
        </ul>
        <button className="nav-btn"><SiStartrek />Get Started</button>
      </nav>
      <section id="home" className="hero-section">
        <div className="container">
          <div className="left-content">
            <h1>
              Future of <span>AI Talent</span> & Digital Innovation
            </h1>
            <p className="main-text">
              ManojAlx.ai helps companies transform learning, hiring,
              deployment, and workforce management using powerful
              AI-driven solutions.
            </p>
          </div>
          <div className="right-content">
            <Proj1 />
          </div>
        </div>
      </section>
      <section id="services" className="services-section">
        <div className="section-container">
          <h2><FaServicestack /> Our Services</h2>
          <div className="grid-container">
            <div className="card">
              <h3>AI Training</h3>
              <p>Upskill your workforce with cutting-edge AI and machine learning workflows.</p>
            </div>
            <div className="card">
              <h3>Smart Hiring</h3>
              <p>Automate and optimize talent acquisition using predictive AI models.</p>
            </div>
            <div className="card">
              <h3>Digital Transformation</h3>
              <p>Migrate traditional workflows into agile, cloud-native digital ecosystems.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="solutions" className="solutions-section">
        <div className="section-container">
          <h2><MdOutlineLightbulb /> AI Solutions</h2>
          <div className="solutions-content">
            <div className="solution-item">
              <h4>Predictive Workforce Management</h4>
              <p>Analyze and forecast resource requirements dynamically to prevent talent gaps.</p>
            </div>
            <div className="solution-item">
              <h4>Automated Code & Deploy Pipelines</h4>
              <p>Integrate custom internal LLMs to securely expedite development cycles.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="contacts" className="contact-section">
        <div className="section-container">
          <h2>Contact Information</h2>
          <div className="contact-box">
            <p><FaPhoneAlt /> +91 9876543298</p>
            <p><FaMailchimp /> manojalx@gmail.com</p>
            <p><FaMapLocationDot /> Hyderabad,Telagana</p>
          </div>
        </div>
      </section>
    </div>
  );
}
export default App;