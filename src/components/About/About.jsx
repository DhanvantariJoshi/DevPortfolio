import "./About.css";
import { motion } from "framer-motion";

import {
  FaRobot,
  FaCode,
  FaBug,
  FaAward,
} from "react-icons/fa";

import aboutImage from "../../assets/images/about.jpeg";

function About() {
  return (
    <section className="about">

      <div className="container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="title">About Me</h2>

          <p className="subtitle">
            Passionate about Test Automation, AI Engineering and Quality
            Assurance.
          </p>
        </motion.div>

        <div className="about-container">

          {/* Left */}

          <motion.div
            className="about-image"
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <img src={aboutImage} alt="About Devdatt" />

          </motion.div>

          {/* Right */}

          <motion.div
            className="about-content"
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <h3>
              Senior Software Development Engineer in Test
            </h3>

            <p>
              I am a passionate SDET with more than
              <strong> 5 years of experience </strong>
              designing scalable automation frameworks,
              developing AI-powered testing solutions,
              and delivering enterprise-quality software.
            </p>

            <p>
              I have worked across Banking,
              Insurance and Logistics domains,
              building automation frameworks from scratch,
              integrating CI/CD pipelines,
              and leading automation initiatives.
            </p>

            <p>
              My recent focus is on AI-powered testing,
              including Test Case Generation Agents,
              Selenium to Playwright Migration,
              Self-Healing Automation,
              and Developer Productivity Tools.
            </p>

            <div className="stats">

              <div className="stat-card">

                <FaCode />

                <h4>5+</h4>

                <p>Years Experience</p>

              </div>

              <div className="stat-card">

                <FaBug />

                <h4>600+</h4>

                <p>Regression Tests</p>

              </div>

              <div className="stat-card">

                <FaRobot />

                <h4>200+</h4>

                <p>Automation Scripts</p>

              </div>

              <div className="stat-card">

                <FaAward />

                <h4>7+</h4>

                <p>Awards</p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default About;