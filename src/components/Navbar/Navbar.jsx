import { useState, useEffect } from "react";
import "./Navbar.css";

import { FaBars, FaTimes, FaDownload } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [sticky, setSticky] = useState(false);

  const menuItems = [
    "home",
    "about",
    "skills",
    "experience",
    "projects",
    "achievement",
    "education",
    "contact",
  ];

  useEffect(() => {
    // Sticky Navbar
    const handleScroll = () => {
      setSticky(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);

    // Active Section Detection
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the section with the highest visibility
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          )[0];

        if (visibleSection) {
          setActive(visibleSection.target.id);
        }
      },
      {
        threshold: [0.3, 0.5, 0.7],
        rootMargin: "-80px 0px -40% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={sticky ? "navbar sticky" : "navbar"}>
      <div className="container nav-container">
        <a href="#home" className="logo">
          Devdatt Joshi<span>.</span>
        </a>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          {menuItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                className={active === item ? "active-link" : ""}
                onClick={closeMenu}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}

          <li>
            <a
              href="/Devdatt_Joshi_Senior_SDET_Resume.pdf"
              download
              className="resume-btn"
              onClick={closeMenu}
            >
              <FaDownload style={{ marginRight: "6px" }} />
              Resume
            </a>
          </li>
        </ul>

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </header>
  );
}

export default Navbar;