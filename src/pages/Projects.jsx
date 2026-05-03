import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  return (
    <>
      <Helmet>
        <title>Projects | Kalyanram Akula</title>
        <meta name="description" content="Explore the projects built by Kalyanram Akula - from AI-powered web apps to ML regression tools and student trackers." />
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
          <h1 className="section-title gradient-text inline-block">Featured Projects</h1>
          <p className="section-subtitle mx-auto mt-4">
            A collection of projects that showcase my skills in AI/ML, full stack development, and data science.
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
