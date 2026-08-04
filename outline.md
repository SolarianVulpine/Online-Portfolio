# Portfolio Website Architecture & Design Specification

This repository contains the source code for Torin Teale’s personal portfolio website[cite: 1, 2]. The site is designed to communicate a creative, airy dynamic paired with solid reliability and software engineering skills[cite: 1, 2].

---

## 1. Project Overview & Vision

* **Target Aesthetic:** Atmospheric, landscape-inspired, "view of the clouds from above." Light-toned, breezy, and modern.
* **Core Professional Narrative:** A reliable, versatile Full-Stack Developer with strong technical fundamentals (React, Node.js, C#, C) and valuable interpersonal skills[cite: 1, 2].
* **Architecture:** Fast, static-site deployment built on React + Vite.
* **Key Features:** Glassmorphism UI elements, smooth scroll-triggered animations (`framer-motion`), fully responsive component design.

---

## 2. Color Palette & Styling Tokens

| Token Name | Hex Code | HSL Value | Design Role |
| :--- | :--- | :--- | :--- |
| `--almond-cream` | `#E6D5BF` | `hsla(34, 44%, 83%, 1)` | Primary light canvas, card background tint[cite: 2] |
| `--deep-teal`[cite: 2] | `#6D877C`[cite: 2] | `hsla(155, 11%, 48%, 1)`[cite: 2] | Primary accent, CTA buttons, active states, hover effects[cite: 2] |
| `--jet-black`[cite: 2] | `#2E3B3D`[cite: 2] | `hsla(188, 14%, 21%, 1)`[cite: 2] | Body text, high-contrast headings, accessibility contrast[cite: 2] |
| `--grey-olive`[cite: 2] | `#7F7562`[cite: 2] | `hsla(39, 13%, 44%, 1)`[cite: 2] | Secondary text, skill tag backgrounds, borders[cite: 1, 2] |
| `--stone-brown`[cite: 2] | `#575043`[cite: 2] | `hsla(39, 13%, 30%, 1)`[cite: 2] | Muted details, secondary dividers[cite: 2] |

### Glassmorphism Utility Class
```css
.glass-card {
  background: rgba(230, 213, 191, 0.65);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px 0 rgba(46, 59, 61, 0.1);
}