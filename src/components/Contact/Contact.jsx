import React from "react";
import "./Contact.css";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaPaperPlane
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h2 className="section-title">Get In Touch</h2>

      <p className="contact-subtitle">
        Interested in working together? Feel free to contact me anytime.
      </p>

      <div className="contact-container">

        {/* Left */}

        <div className="contact-info">

          <div className="contact-card">
            <FaEnvelope />
            <div>
              <h3>Email</h3>
              <p>djworkpune@gmail.com</p>
            </div>
          </div>

          <div className="contact-card">
            <FaPhoneAlt />
            <div>
              <h3>Phone</h3>
              <p>+91 9637049034</p>
            </div>
          </div>

          <div className="contact-card">
            <FaMapMarkerAlt />
            <div>
              <h3>Location</h3>
              <p>Pune, Maharashtra, India</p>
            </div>
          </div>

          <div className="social-links">

            <a
              href="https://linkedin.com/in/devdatt-joshi"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>


          </div>

        </div>

        {/* Right */}

        <div className="contact-form">

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">

              <FaPaperPlane />

              Send Message

            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;