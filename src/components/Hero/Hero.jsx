import "./Hero.css";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaDownload,
} from "react-icons/fa";

import profile from "../../assets/images/profile.jpeg";

function Hero() {
  return (
    <section className="hero">

      <div className="container hero-container">

        {/* LEFT */}

        <motion.div
          className="hero-content"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >

          <p className="hero-tag">
            👋 Hello, I'm
          </p>

          <h1>
            Devdatt <span>Joshi</span>
          </h1>

          <h2>
            Senior Software Development Engineer in Test
          </h2>

          <TypeAnimation
            sequence={[
              "AI Test Automation Engineer",
              1800,
              "Playwright Expert",
              1800,
              "Selenium Automation Engineer",
              1800,
              "Framework Architect",
              1800,
              "CI/CD Automation",
              1800,
            ]}
            wrapper="span"
            repeat={Infinity}
            className="typing"
          />

          <p className="hero-description">
            Passionate about building scalable automation frameworks,
            AI-powered testing solutions, and delivering high-quality software
            across Banking, Insurance, and Logistics domains.
          </p>

          <div className="hero-buttons">

            <a href="/Devdatt_Joshi_Senior_SDET_Resume.pdf" download className="btn">
              <FaDownload />
              Download Resume
            </a>

             <a href="#projects" className="btn">
              View My Work
            </a>

            <a href="#contact" className="btn outline-btn">
              Contact Me
            </a>


          </div>

          <div className="social-icons">

            <a
              href="https://linkedin.com/in/devdatt-joshi"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=djworkpune@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaEnvelope />
            </a>
          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          className="hero-image"
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="image-circle">

            <img
              src={profile}
              alt="Devdatt Joshi"
            />

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;