
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiGithub,
  FiExternalLink,
  FiCalendar,
  FiCode,
} from 'react-icons/fi';

export default function ProjectCard({ project, index }) {
  const [imageError, setImageError] = useState(false);

  const hasGithub = Boolean(project.github && project.github !== '#');
  const hasLiveDemo = Boolean(project.live && project.live !== '#');

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group glass-card overflow-hidden flex flex-col"
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden bg-dark-800">
        {!imageError && project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            onError={() => setImageError(true)}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <FiCode size={44} className="text-neon-cyan" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/20 to-transparent" />

        {project.status && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-dark-900/90 text-neon-cyan border border-neon-cyan/30 backdrop-blur-md">
              {project.status}
            </span>
          </div>
        )}

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold text-white">
            {project.title}
          </h3>
          <p className="text-sm text-gray-300">
            {project.subtitle}
          </p>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-5 flex flex-col flex-1">
        {project.date && (
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
            <FiCalendar size={13} />
            {project.date}
          </div>
        )}

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Features */}
        {project.features?.length > 0 && (
          <ul className="space-y-1.5 mb-4">
            {project.features.map((feature, i) => (
              <li
                key={i}
                className="text-sm text-gray-500 dark:text-gray-400 flex items-start gap-2"
              >
                <span className="text-neon-cyan mt-1 shrink-0">
                  &#9656;
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium rounded-full bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Always-visible action buttons */}
        <div className="flex items-center gap-3 pt-3 mt-auto border-t border-gray-200 dark:border-dark-600">

          {hasGithub ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code`}
              className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-gray-100 dark:bg-dark-600 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-500 transition-colors"
            >
              <FiGithub size={16} />
              GitHub
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="GitHub repository coming soon"
              className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-gray-100/60 dark:bg-dark-600/60 text-gray-400 dark:text-gray-500 cursor-not-allowed"
            >
              <FiGithub size={16} />
              GitHub
            </button>
          )}

          {hasLiveDemo ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live demo`}
              className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-neon-cyan to-neon-blue text-dark-900 hover:opacity-90 transition-opacity"
            >
              <FiExternalLink size={16} />
              Live Demo
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Live demo coming soon"
              className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-gray-100/60 dark:bg-dark-600/60 text-gray-400 dark:text-gray-500 cursor-not-allowed"
            >
              <FiExternalLink size={16} />
              Live Demo
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
