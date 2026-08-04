import React from "react";
import styles from "./Hero.module.scss";
import { GitHub, Linkedin, Mail } from "lucide-react";
import data from "../data/portfolioData";

export default function Hero() {
  return (
    <section className={`${styles.hero} container`}>
      <div className={styles.content}>
        <div className={styles.text}>
          <h1>Hi, I’m {data.user.name}.</h1>
          <p className={styles.lead}>{data.user.title}</p>
          <div className={styles.actions}>
            <a href="#contact" className="glass-card" role="button">
              Contact
            </a>
            <a
              href={data.user.socials.github}
              target="_blank"
              rel="noreferrer"
              className="glass-card"
            >
              GitHub
            </a>
            <a
              href={data.user.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-card"
            >
              LinkedIn
            </a>
          </div>
        </div>
        <div className={styles.avatar}>
          <div
            className="glass-card"
            style={{
              padding: "1rem",
              width: 180,
              height: 180,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 140,
                height: 140,
                background:
                  "linear-gradient(135deg,var(--deep-teal),var(--grey-olive))",
                borderRadius: 999,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
