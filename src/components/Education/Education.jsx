import React from "react";
import "./Education.css";

import {
  FaGraduationCap,
  FaCertificate,
  FaUniversity,
} from "react-icons/fa";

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
    organization: "ISTQB",
  },
  {
    title: "Playwright Automation",
    organization: "Professional Experience",
  },
  {
    title: "Selenium Automation",
    organization: "Professional Experience",
  },
  {
    title: "Azure DevOps CI/CD",
    organization: "Professional Experience",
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

              <div>

                <h4>{item.degree}</h4>

                <h5>{item.specialization}</h5>

                <p>

                  <FaUniversity />

                  {item.college}

                </p>

                <span>{item.location}</span>

                <div className="duration">

                  {item.duration}

                </div>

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

            <div className="certificate" key={index}>

              <h4>{item.title}</h4>

              <span>{item.organization}</span>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Education;