import React from "react";
import styles from "./Contact.module.scss";
import data from "../data/portfolioData";

export default function Contact() {
  return (
    <section className={`container ${styles.contact}`}>
      <h2>Contact</h2>
      <div className={styles.layout}>
        <form
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            window.location = `mailto:${data.user.email}`;
          }}
        >
          <label>
            Name
            <input name="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows={6} required />
          </label>
          <button className="glass-card" type="submit">
            Send
          </button>
        </form>
        <div className={styles.info}>
          <div className="glass-card" style={{ padding: "1rem" }}>
            <p>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${data.user.email}`}>{data.user.email}</a>
            </p>
            <p>
              <strong>Location:</strong> {data.user.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
