import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <>
      <Helmet>
        <title>AI/ML & Full Stack Projects | Kalyanram Akula</title>

        <meta
          name="description"
          content="Explore Kalyanram Akula's AI/ML, Machine Learning, Deep Learning, Full Stack, and Data Science projects, including real-world intelligent applications and web solutions."
        />

        <meta
          name="keywords"
          content="Kalyanram Akula projects, AI ML projects, Machine Learning projects, Deep Learning projects, Full Stack projects, Data Science projects, Python projects, React projects, AI applications"
        />

        <meta name="author" content="Kalyanram Akula" />
        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://www.kalyanramakula.me/projects" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.kalyanramakula.me/projects"
        />
        <meta
          property="og:title"
          content="AI/ML & Full Stack Projects | Kalyanram Akula"
        />
        <meta
          property="og:description"
          content="Explore Kalyanram Akula's projects across AI/ML, Deep Learning, Full Stack Development, and Data Science."
        />
        <meta
          property="og:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="AI/ML & Full Stack Projects | Kalyanram Akula"
        />
        <meta
          name="twitter:description"
          content="Explore Kalyanram Akula's AI/ML, Full Stack, Deep Learning, and Data Science projects."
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
            What I&apos;ve Built
          </p>
          <h1 className="section-title gradient-text inline-block">
            Featured Projects
          </h1>
          <p className="section-subtitle mx-auto mt-4">
            A collection of projects that showcase my skills in AI/ML, full
            stack development, and data science.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>
    </>
  );
}
