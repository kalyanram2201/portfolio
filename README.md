# Kalyanram Akula — Personal Portfolio

A personal portfolio website built with **Vite + React**, showcasing my skills, projects, experience, and journey as an AI/ML Engineer and Full Stack Developer.

🔗 **Live Site:** [your-portfolio-link.vercel.app](https://your-portfolio-link.vercel.app) *(update after deployment)*

---

## About

This portfolio is a multi-page React SPA that represents who I am as a developer — from my hands-on ML projects to my full-stack web apps. It includes a blog section, working contact form, dark/light mode toggle, and smooth animations throughout.

---

## Pages

- **Home** — Animated hero section with a typewriter tagline and call-to-action buttons
- **About** — My background, education, and what drives me
- **Skills** — Tech stack organized by category with visual indicators
- **Projects** — Showcase of key projects with GitHub links, live demos, and tech tags
- **Experience** — Work experience in a vertical timeline layout
- **Certifications & Achievements** — NPTEL, Oracle, Udemy certs and hackathon wins
- **Blog** — Articles on AI/ML, full-stack dev, and project learnings
- **Contact** — Reach me via the contact form or through my socials

---

## Tech Stack

- **Framework:** Vite + React 18
- **Routing:** React Router v6
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Particles:** tsparticles
- **Typewriter:** react-type-animation
- **Contact Form:** EmailJS
- **Theme:** React Context API (Dark / Light mode)
- **SEO:** react-helmet-async

---

## Getting Started

### Prerequisites
- Node.js v18+
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/kalyanram2201/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

### Environment Variables

Create a `.env` file in the root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> Get these from [emailjs.com](https://www.emailjs.com/)

---

## Project Structure

```
src/
├── assets/          # Images and resume PDF
├── components/      # Navbar, Footer, ProjectCard, SkillBar, Timeline, etc.
├── context/         # ThemeContext (dark/light mode)
├── data/            # projects.js, skills.js, experience.js, blog.js
├── pages/           # One file per page (Home, About, Skills, ...)
├── styles/          # global.css
├── App.jsx          # Routes + ThemeProvider
└── main.jsx         # Entry point
```

---

## Featured Projects

### KrishiSathi — AI-Powered Web App
Full-stack platform using React + Flask that delivers real-time crop management recommendations powered by a custom ML module.
> React · Flask · Machine Learning · REST API · Python

### FWD Project — ML Regression Web App
Flask-based web app exposing a trained regression model through structured API endpoints with real-time prediction output.
> Flask · Python · Scikit-learn · Regression

### EduTrack — Student Performance Tracker
Web analytics dashboard for tracking attendance, quizzes, and student progress — reduced instructor reporting time by ~60%.
> HTML · CSS · JavaScript · Data Visualization

---

## Contact

- 📧 kalyanramakula2201@gmail.com
- 💼 [linkedin.com/in/kalyanram-akula](https://www.linkedin.com/in/kalyanram-akula)
- 🐙 [github.com/kalyanram2201](https://github.com/kalyanram2201)
- 🧩 [leetcode.com/u/kalyanram_2201](https://leetcode.com/u/kalyanram_2201)

---

## Deployment

This site is deployed on **Vercel**. Every push to `main` triggers an automatic redeployment.

For **Netlify**, add a `_redirects` file inside `/public`:
```
/*    /index.html   200
```

---

## License

This project is open source and available under the [MIT License](LICENSE).
