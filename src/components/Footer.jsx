import React from "react";
import styles from "./Footer.module.scss";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className={`glass-card ${styles.footer}`}>
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>© {new Date().getFullYear()} Torin Teale</div>
        <a href="#root" aria-label="Back to top">
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
