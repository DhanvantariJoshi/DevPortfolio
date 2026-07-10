import React from "react";
import "./Education.css";

import {
  FaGraduationCap,
  FaCertificate,
  FaUniversity,
  FaExternalLinkAlt,
} from "react-icons/fa";

// ===== Certificate Imports =====
import istqb from "../../assets/images/certificates/ISTQB.jpeg";
import toscaLevel1 from "../../assets/images/certificates/toscaAS!.jpeg";
import toscaLevel2 from "../../assets/images/certificates/AS2.jpeg";
import toscaAE1 from "../../assets/images/certificates/AE1.jpeg";
import jmeter from "../../assets/images/certificates/jmeter.jpeg";

const education = [
  {
    degree: "Bachelor of Technology",
    specialization: "Computer Science & Engineering",
    college: "D.Y. Patil College of Engineering & Technology",
    location: "Kolhapur, Maharashtra",
    duration: "2016 - 2020",
  },
];

const certifications = [
  {
    title: "ISTQB® Certified Tester Foundation Level (CTFL)",
    organization: "Indian Testing Board (ISTQB)",
    year: "2026",
    file: istqb,
  },

  {
    title: "Tricentis Tosca Automation Specialist Level 1",
    organization: "Tricentis",
    year: "2022",
    file: toscaLevel1,
  },

  {
    title: "Tricentis Tosca Automation Specialist Level 2",
    organization: "Tricentis",
    year: "2022",
    file: toscaLevel2,
  },

  {
    title: "Tricentis Tosca Deep Dive – Automating Beyond Web Applications (AE1)",
    organization: "Tricentis",
    year: "2024",
    file: toscaAE1,
  },

  {
    title: "Apache JMeter Pro",
    organization: "BlazeMeter University",
    year: "2023",
    file: jmeter,
  },
];

function Education() {
  return (
    <section className="education" id="education">
      <h2 className="section-title">Education & Certifications</h2>

      <div className="education-container">

        {/* Education */}
        <div className="education-card">
          <div className="card-heading">
            <FaGraduationCap />
            <h3>Education</h3>
          </div>

          {education.map((item, index) => (
            <div className="education-item" key={index}>
              <div className="timeline-dot"></div>

              <div className="education-content">
                <h4>{item.degree}</h4>
                <h5>{item.specialization}</h5>

                <p>
                  <FaUniversity className="icon" />
                  {item.college}
                </p>

                <span>{item.location}</span>

                <div className="duration">{item.duration}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="education-card">
          <div className="card-heading">
            <FaCertificate />
            <h3>Certifications</h3>
          </div>

          {certifications.map((item, index) => (
          <div
            className="certificate"
            key={index}
            onClick={() => window.open(item.file, "_blank")}
          >
            <div className="certificate-header">
              <h4>{item.title}</h4>
              <FaExternalLinkAlt />
            </div>

            <span>{item.organization}</span>

            <p className="certificate-year">{item.year}</p>
          </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;