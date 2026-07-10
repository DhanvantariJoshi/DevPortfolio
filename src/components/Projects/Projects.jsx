import React from "react";
import "./Projects.css";

import {
  FaRobot,
  FaCode,
  FaBug,
  FaLaptopCode,
  FaTools,
  FaCheckCircle,
  FaBuilding,
  FaCalendarAlt,
  FaArrowRight
} from "react-icons/fa";

const projects = [
  {
    title: "AI Test Case Generation Agent",
    icon: <FaRobot />,
    domain: "Banking",
    duration: "2025 - Present",
    status: "Production",
    impact: "Reduced manual test case creation by 70%.",
    description:
      "AI-powered solution that automatically generates automation test cases from user stories and functional requirements.",

    technologies: [
      "AI",
      "Playwright",
      "C#",
      "Azure DevOps"
    ]
  },

  {
    title: "Selenium → Playwright Migration",
    icon: <FaCode />,
    domain: "Banking",
    duration: "2025",
    status: "Production",
    impact: "Migrated legacy automation with minimal manual effort.",
    description:
      "AI-powered migration agent that converts Selenium automation into Playwright while preserving the framework architecture.",

    technologies: [
      "Playwright",
      "Selenium",
      "AI",
      "Migration"
    ]
  },

  {
    title: "Self-Healing Automation",
    icon: <FaBug />,
    domain: "Banking",
    duration: "2025",
    status: "In Progress",
    impact: "Reduced flaky failures and maintenance cost.",
    description:
      "Self-healing automation framework that automatically repairs broken UI locators.",

    technologies: [
      "Playwright",
      "AI",
      "Automation",
      "Locator Healing"
    ]
  },

  {
    title: "AI VS Code Extension",
    icon: <FaLaptopCode />,
    domain: "Internal Tool",
    duration: "2025",
    status: "Production",
    impact: "Improved developer productivity by 60%.",
    description:
      "GitHub Copilot integrated VS Code extension for automation engineers.",

    technologies: [
      "VS Code",
      "Copilot",
      "TypeScript",
      "AI"
    ]
  },

  {
    title: "Enterprise Automation Framework",
    icon: <FaTools />,
    domain: "Insurance & Logistics",
    duration: "2021 - 2025",
    status: "Production",
    impact: "Designed scalable automation frameworks from scratch.",
    description:
      "Enterprise-grade Selenium & Playwright framework using Page Object Model, reusable components and CI/CD integration.",

    technologies: [
      "Playwright",
      "Selenium",
      "POM",
      "Azure DevOps",
      "NUnit"
    ]
  }
];

function Projects() {
  return (
    <section id="projects" className="projects">

      <h2 className="section-title">Featured Projects</h2>

      <p className="project-subtitle">
        Enterprise automation projects delivered across Banking,
        Insurance and Logistics domains.
      </p>

      <div className="project-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <div className="project-header">

              <div className="project-icon">
                {project.icon}
              </div>

              <span className="status">
                <FaCheckCircle />
                {project.status}
              </span>

            </div>

            <h3>{project.title}</h3>

            <div className="meta">

              <span>
                <FaBuilding />
                {project.domain}
              </span>

              <span>
                <FaCalendarAlt />
                {project.duration}
              </span>

            </div>

            <p className="description">
              {project.description}
            </p>

            <div className="project-tech">

              {project.technologies.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}

            </div>

            <div className="impact">

              <h4>Key Impact</h4>

              <p>{project.impact}</p>

            </div>

            <div className="project-footer">
              <span>🔒 Confidential Client Project</span>
            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;