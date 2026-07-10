import React from "react";
import "./Skills.css";

import {
  FaCode,
  FaRobot,
  FaBug,
  FaCloud,
  FaServer,
  FaTasks,
  FaGlobe
} from "react-icons/fa";

const skills = [
  {
    title: "Languages",
    icon: <FaCode />,
    items: [
      "C# / .NET",
      "Java",
      "JavaScript",
      "TypeScript",
      "Python"
    ]
  },
  {
    title: "AI & Agentic Automation",
    icon: <FaRobot />,
    items: [
      "AI Test Case Generator",
      "Selenium → Playwright Migration",
      "Self-Healing Automation",
      "GitHub Copilot",
      "AI VS Code Extension"
    ]
  },
  {
    title: "Automation",
    icon: <FaBug />,
    items: [
      "Playwright",
      "Selenium",
      "TestCafe",
      "Tosca",
      "POM",
      "BDD",
      "NUnit"
    ]
  },
  {
    title: "API & Performance",
    icon: <FaServer />,
    items: [
      "REST APIs",
      "Postman",
      "Apache JMeter",
      "Dynamic Test Data"
    ]
  },
  {
    title: "CI / CD",
    icon: <FaCloud />,
    items: [
      "Azure DevOps",
      "Jenkins",
      "Git",
      "GitHub"
    ]
  },
  {
    title: "Cross Browser",
    icon: <FaGlobe />,
    items: [
      "BrowserStack",
      "LambdaTest"
    ]
  },
  {
    title: "Management",
    icon: <FaTasks />,
    items: [
      "Azure Test Plans",
      "Jira",
      "AIO Test Cases",
      "Confluence"
    ]
  }
];

function Skills() {
  return (
    <section id="skills" className="skills">

      <h2 className="section-title">Technical Skills</h2>

      <p className="skills-subtitle">
        Technologies, frameworks and tools I use to build robust automation
        solutions and enterprise applications.
      </p>

      <div className="skills-grid">

        {skills.map((skill, index) => (

          <div className="skill-card" key={index}>

            <div className="skill-icon">
              {skill.icon}
            </div>

            <h3>{skill.title}</h3>

            <ul>

              {skill.items.map((item, i) => (

                <li key={i}>
                  ✔ {item}
                </li>

              ))}

            </ul>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;