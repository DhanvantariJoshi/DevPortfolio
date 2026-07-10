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

import award1 from "../../assets/images/Achievment/emtechspotaward2022.jpeg";
import award2 from "../../assets/images/Achievment/emtechSpotAward2023.jpeg";
import award3 from "../../assets/images/Achievment/excllanceAward2024.jpeg";
import award4 from "../../assets/images/Achievment/emtechsparkAward2025.jpeg";
import award5 from "../../assets/images/Achievment/patontheback2026.jpeg";


const achievements = [
  {
    image: award1,
    title: "Spot Award",
    year: "2022",
    company: "Emtec",
    description:
      "Recognized for outstanding performance and valuable contributions toward delivering high-quality automation solutions while ensuring timely project execution.",

    tags: ["Automation", "Performance", "Recognition"],
  },

  {
    image: award2,
    title: "Spot Award",
    year: "2023",
    company: "Emtec",
    description:
      "Awarded for exceptional ownership, consistent delivery, and significant contributions to automation initiatives that improved project efficiency.",

    tags: ["Automation", "Ownership", "Delivery"],
  },

  {
    image: award3,
    title: "Excellence Award",
    year: "2024",
    company: "BridgeNext",
    description:
      "Honored for outstanding commitment, continuous improvement, and excellence in delivering high-quality automation solutions while contributing to organizational success.",

    tags: ["Excellence", "Automation", "Innovation"],
  },

  {
    image: award4,
    title: "Spark Award",
    year: "2025",
    company: "BridgeNext",
    description:
      "Recognized for valuable contributions, dedication, and consistent performance that positively impacted the organization and project success.",

    tags: ["Recognition", "Contribution", "Teamwork"],
  },

  {
    image: award5,
    title: "Pat On The Back Award",
    year: "2026",
    company: "Tietoevry",
    description:
      "Received the 'Pat On The Back Award' for advancing test automation with strong technical skills, ownership, and commitment to delivering quality engineering solutions.",

    tags: ["Test Automation", "Ownership", "Technical Excellence"],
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