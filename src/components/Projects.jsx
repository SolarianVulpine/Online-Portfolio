import React from "react";
import { motion } from "framer-motion";
import data from "../data/portfolioData";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.scss";

export default function Projects() {
  return (
    <section className={`container ${styles.projects}`}>
      <h2>Projects</h2>
      <div className={styles.grid}>
        {data.projects.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
          >
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
