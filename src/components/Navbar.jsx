import React from "react";
import styles from "./Navbar.module.scss";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <header className={`${styles.nav} glass-card`}>
      <nav className={styles.inner}>
        <div className={styles.brand}>Torin Teale</div>
        <ul className={styles.links}>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#resume">Resume</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <div className={styles.icons}>
          <a href="https://github.com/SolarianVulpine" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a
            href="http://www.linkedin.com/in/torin-teale"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a href="mailto:TorinTeale@gmail.com" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </nav>
    </header>
  );
}
