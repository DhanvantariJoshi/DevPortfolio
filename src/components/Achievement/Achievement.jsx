import React, { useState } from "react";
import "./Achievement.css";

import {
  FaAward,
  FaSearchPlus,
  FaTimes,
  FaBuilding,
  FaTrophy,
  FaCertificate,
  FaStar,
} from "react-icons/fa";

import award1 from "../../assets/images/about.JPEG";
import award2 from "../../assets/images/about.JPEG";
import award3 from "../../assets/images/about.JPEG";
import award4 from "../../assets/images/about.JPEG";

const achievements = [
  {
    image: award1,
    title: "Excellence Award",
    year: "2022",
    company: "BridgeNext",
    description:
      "Recognized for outstanding contribution towards automation framework development and delivering quality software solutions.",

    tags: ["Automation", "Innovation", "Quality"],
  },

  {
    image: award2,
    title: "Spot Award",
    year: "2023",
    company: "BridgeNext",
    description:
      "Awarded for delivering critical automation features ahead of schedule while maintaining excellent quality.",

    tags: ["Playwright", "Delivery", "Teamwork"],
  },

  {
    image: award3,
    title: "Excellence Award",
    year: "2024",
    company: "BridgeNext",
    description:
      "Recognized for continuous improvement, framework enhancement and automation excellence.",

    tags: ["Framework", "Leadership", "Automation"],
  },

  {
    image: award4,
    title: "Pat On The Back",
    year: "2025",
    company: "EG India",
    description:
      "Received appreciation for AI Automation initiatives and exceptional ownership of enterprise projects.",

    tags: ["AI", "Banking", "Ownership"],
  },
];

function Achievement() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="achievement" id="achievement">
      <h2 className="section-title">Achievements & Awards</h2>

      <p className="achievement-subtitle">
        Awards, recognitions and milestones achieved throughout my professional
        journey.
      </p>

      {/* Gallery */}

      <div className="achievement-grid">
        {achievements.map((item, index) => (
          <div className="achievement-card" key={index}>
            <div
              className="achievement-image"
              onClick={() => setSelectedImage(item.image)}
            >
              <img src={item.image} alt={item.title} />

              <div className="overlay">
                <FaSearchPlus />
                <span>View Certificate</span>
              </div>
            </div>

            <div className="achievement-content">
              <div className="achievement-title">
                <FaAward />
                <h3>{item.title}</h3>
              </div>

              <span className="year">{item.year}</span>

              <div className="company">
                <FaBuilding />
                {item.company}
              </div>

              <p className="description">{item.description}</p>

              <div className="tags">
                {item.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}

      {selectedImage && (
        <div
          className="lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <FaTimes className="close-btn" />

          <img src={selectedImage} alt="Achievement" />
        </div>
      )}
    </section>
  );
}

export default Achievement;