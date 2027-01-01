<div align="center">
  <img src="docs/banner.svg" width="100%" alt="Hemanth Rajkumar A R — Engineering Portfolio" />
</div>

<p align="center">
  <a href="https://hemanth-rajkumar.vercel.app/"><strong>Live Demo</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#highlights"><strong>Highlights</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#architecture"><strong>Architecture</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#local-development"><strong>Local Setup</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#author--contact"><strong>Contact</strong></a>
</p>

---

## Overview

A black, charcoal, and electric-orange personal engineering portfolio showcasing verified projects across AI/ML, concurrent Java backends, workflow automation, and full-stack development. Deployed live at **[hemanth-rajkumar.vercel.app](https://hemanth-rajkumar.vercel.app/)**.

## Highlights

- **Accessible Cinematic Intro:** Layered opening sequence (`≤ 4s`, `Skip Intro` button, once per browser session, auto-skipped for `prefers-reduced-motion`).
- **Interactive Hero:** Pointer-driven parallax artwork disabled cleanly on touch devices and reduced-motion preferences.
- **Filterable Technical Stack:** Categorized skills across Programming Languages, AI & ML, Web Development, Tools, and Core CS.
- **Project Case-Study Modal:** Verified highlights and real application screenshots with interactive gallery navigation.
- **Direct Contact Hub:** One-click `mailto:` actions and `Copy Email` button with live confirmation.
- **Responsive Design:** Built for both desktop and mobile viewports with zero horizontal overflow.

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 18, TypeScript 5.7, Vite 6 |
| **Icons** | Lucide React, React Icons |
| **Styling** | Custom CSS design tokens & `prefers-reduced-motion` support |
| **Deployment** | Vercel (`https://hemanth-rajkumar.vercel.app/`) |

---

## Architecture

```text
src/
├── assets/projects/     # Real application screenshots
├── components/          # Hero, About, Skills, Projects, ProjectModal, Education, Contact
├── data/portfolio.ts    # Centralized typed profile, skill, and project data
├── hooks/               # useParallax, useReducedMotion, useScrollReveal
├── App.tsx
└── index.css
```

---

## Showcased Projects

| Project | Stack | Repository |
| :--- | :--- | :--- |
| **RailSync** | Java 17+, Spring Boot 3.3, Hibernate/JPA, H2/MySQL 8, OpenAPI | [RailSync](https://github.com/hemanthrajkumarar2007/RailSync) |
| **FlowCare AI** | Python, FastAPI, Pydantic, React 18, TypeScript, Vite, Pytest | [cypher-4.0-flowcare-ai](https://github.com/hemanthrajkumarar2007/cypher-4.0-flowcare-ai) |
| **Velora AI** | n8n, OpenRouter LLMs, OpenAI STT, Telegram Bot API, Google Workspace | [Velora-AI-Telegram-Assistant](https://github.com/hemanthrajkumarar2007/Velora-AI-Telegram-Assistant) |
| **Tailor Management System** | Python, Flask 3.1, SQLite, Jinja2 | [tailor-management-system](https://github.com/hemanthrajkumarar2007/tailor-management-system) |
| **Personal Finance Tracker** | Python, Tkinter, CSV, Matplotlib | [personal-finance-tracker](https://github.com/hemanthrajkumarar2007/personal-finance-tracker) |

---

## Local Development

```bash
git clone https://github.com/hemanthrajkumarar2007/hemanth-portfolio.git
cd hemanth-portfolio
npm install
npm run dev
```

Build and verify production bundle:

```bash
npm run build
npm run preview
```

---

## Author & Contact

**Hemanth Rajkumar A R** — B.Tech AI & ML, NMIT Bengaluru  
[Portfolio](https://hemanth-rajkumar.vercel.app/) &nbsp;&middot;&nbsp; [GitHub](https://github.com/hemanthrajkumarar2007) &nbsp;&middot;&nbsp; [LinkedIn](https://linkedin.com/in/hemanth-rajkumar) &nbsp;&middot;&nbsp; [Email](mailto:hemanthrajkumarar2007@gmail.com)
