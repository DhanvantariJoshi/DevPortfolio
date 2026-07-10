import React from "react";
import "./Experience.css";
import { FaBriefcase } from "react-icons/fa";

const experiences = [
  {
    company: "EG India Pvt. Ltd.",
    designation: "Senior Software Engineer",
    duration: "Apr 2025 – Present",
    domain: "Banking Domain",
    technologies: [
      "Playwright",
      "Selenium",
      "AI Agents",
      "Azure DevOps",
      "GitHub Copilot"
    ],
    responsibilities: [
      "Built AI Test Case Generation Agent.",
      "Developed Selenium to Playwright Migration Agent.",
      "Working on Self-Healing Test Automation.",
      "Created AI-powered VS Code Extension integrated with GitHub Copilot.",
      "Maintaining 200+ automated test cases in a 600+ regression suite.",
      "Integrated automation with Azure DevOps CI/CD.",
      "Reduced flaky tests using better locator strategies and synchronization."
    ]
  },
  {
    company: "BridgeNext (Emtec Technologies)",
    designation: "Software Automation Test Engineer",
    duration: "Sept 2021 – Apr 2025",
    domain: "Banking | Insurance | Logistics",
    technologies: [
      "Playwright",
      "Selenium",
      "LambdaTest",
      "REST API",
      "Azure DevOps"
    ],
    responsibilities: [
      "Automated banking account and transaction workflows.",
      "Designed automation framework from scratch for Insurance domain.",
      "Built Selenium framework for Logistics project.",
      "Implemented Page Object Model architecture.",
      "Integrated automation into CI pipelines.",
      "Improved automation stability and execution speed.",
      "Participated in sprint planning and automation strategy."
    ]
  },
  {
    company: "BridgeNext",
    designation: "Associate / Trainee Automation Engineer",
    duration: "Sept 2021 – Feb 2022",
    domain: "Automation Engineering",
    technologies: [
      "Playwright",
      "Selenium",
      "REST API"
    ],
    responsibilities: [
      "Developed Smoke and Regression automation scripts.",
      "Integrated API calls for dynamic test data.",
      "Worked with senior engineers on defect analysis.",
      "Supported automation maintenance activities."
    ]
  }
];

function Experience() {
  return (
    <section id="experience" className="experience">
      <h2 className="section-title">Professional Experience</h2>

      <div className="timeline">

        {experiences.map((exp, index) => (

          <div className="timeline-item" key={index}>

            <div className="timeline-icon">
              <FaBriefcase />
            </div>

            <div className="timeline-content">

              <div className="experience-header">

                <div>
                  <h3>{exp.designation}</h3>
                  <h4>{exp.company}</h4>
                </div>

                <span>{exp.duration}</span>

              </div>

              <p className="domain">{exp.domain}</p>

              <div className="tech-stack">

                {exp.technologies.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}

              </div>

              <ul>

                {exp.responsibilities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}

              </ul>

            </div>

          </div>

        ))}

      </div>
    </section>
  );
}

export default Experience;