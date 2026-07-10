import React from "react";
import "./Footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp
} from "react-icons/fa";

function Footer() {

  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left */}

        <div className="footer-about">

          <h2>
            Devdatt <span>Joshi</span>
          </h2>

          <p>
            Senior Software Development Engineer in Test (SDET) passionate
            about AI-powered automation, Playwright, Selenium and building
            scalable enterprise automation frameworks.
          </p>

        </div>

        {/* Center */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>

          <a href="#about">About</a>

          <a href="#skills">Skills</a>

          <a href="#experience">Experience</a>

          <a href="#projects">Projects</a>

          <a href="#achievement">Achievements</a>

          <a href="#education">Education</a>

          <a href="#contact">Contact</a>

        </div>

        {/* Right */}

        <div className="footer-contact">

          <h3>Connect</h3>

          <p>📧 djworkpune@gmail.com</p>

          <p>📱 +91 9637049034</p>

          <div className="footer-social">

            <a
              href="https://linkedin.com/in/devdatt-joshi"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a href="mailto:djworkpune@gmail.com">
              <FaEnvelope />
            </a>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="footer-bottom">

        <p>

          © {year} Devdatt Joshi. All Rights Reserved.

        </p>

        <a href="#home" className="back-top">

          <FaArrowUp />

        </a>

      </div>

    </footer>
  );
}

export default Footer;