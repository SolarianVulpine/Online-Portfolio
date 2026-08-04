import React from "react";
import styles from "./SkillsExperience.module.scss";
import data from "../data/portfolioData";

export default function SkillsExperience() {
  return (
    <section className={`container ${styles.wrapper}`}>
      <h2>Skills & Experience</h2>
      <div className={styles.grid}>
        <div>
          <h3>Technical</h3>
          <ul className={styles.badges}>
            {data.skills.technical.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Tools</h3>
          <ul className={styles.badges}>
            {data.skills.tools.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Transferable Experience</h3>
          <ul>
            {data.experience.map((e) => (
              <li key={e.role}>
                {e.role} — {e.org}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
