
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <>
      <Helmet>
        <title>
          AI/ML, Generative AI & Full Stack Projects | Kalyanram Akula
        </title>

        <meta
          name="description"
          content="Explore Kalyanram Akula's projects in Artificial Intelligence, Machine Learning, Generative AI, Agentic AI, multi-agent systems, and full-stack development. Discover Wayfinder, KrishiSathi, MediHub, and more."
        />

        <meta
          name="keywords"
          content="Kalyanram Akula projects, AI projects, Machine Learning projects, Generative AI, Agentic AI, Multi-Agent Systems, LangGraph, RAG, Deep Learning, Full Stack Development, Python, React, FastAPI"
        />

        <meta name="author" content="Kalyanram Akula" />
        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://www.kalyanramakula.me/projects"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.kalyanramakula.me/projects"
        />
        <meta
          property="og:title"
          content="AI/ML & Generative AI Projects | Kalyanram Akula"
        />
        <meta
          property="og:description"
          content="Explore projects in AI/ML, Agentic AI, multi-agent systems, and full-stack development by Kalyanram Akula."
        />
        <meta
          property="og:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />
        <meta
          property="og:image:alt"
          content="Kalyanram Akula - AI/ML and Software Development Portfolio"
        />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="AI/ML & Generative AI Projects | Kalyanram Akula"
        />
        <meta
          name="twitter:description"
          content="Explore AI/ML, Agentic AI, multi-agent systems, and full-stack projects."
        />
        <meta
          name="twitter:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />
      </Helmet>

      <section className="section-container pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-neon-cyan tracking-widest uppercase mb-3">
            What I've Built
          </p>

          <h1 className="section-title gradient-text inline-block">
            Featured Projects
          </h1>

          <p className="section-subtitle mx-auto mt-4">
            Exploring the intersection of Artificial Intelligence,
            Generative AI, Agentic Systems, and Full Stack Development
            through practical projects and real-world applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </section>
    </>
  );
}
