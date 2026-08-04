import React from "react";
import styles from "./ProjectCard.module.scss";

export default function ProjectCard({ project }) {
  return (
    <article className={`${styles.card} glass-card`}>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className={styles.actions}>
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer">
            Live
          </a>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer">
            Repo
          </a>
        )}
      </div>
    </article>
  );
}
