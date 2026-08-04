import React from "react";
import styles from "./Resume.module.scss";

export default function Resume() {
  return (
    <section className={`container ${styles.resume}`}>
      <h2>Resume</h2>
      <div className={styles.preview + " glass-card"}>
        <p>Preview of Torin_Teale_Resume.pdf (replace in /public)</p>
      </div>
      <div style={{ marginTop: 12 }}>
        <a
          href="/Torin_Teale_Resume.pdf"
          download
          className="glass-card"
          role="button"
        >
          Download Resume (PDF)
        </a>
      </div>
    </section>
  );
}
