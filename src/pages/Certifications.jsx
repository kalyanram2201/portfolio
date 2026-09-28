import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { FiAward, FiExternalLink, FiStar, FiZap } from "react-icons/fi";
import { certifications, achievements } from "../data/certifications";

export default function Certifications() {
  return (
    <>
      <Helmet>
        <title>Certifications & Achievements | Kalyanram Akula</title>

        <meta
          name="description"
          content="Explore Kalyanram Akula's professional certifications, technical achievements, AI/ML accomplishments, and recognition in Computer Science and software development."
        />

        <meta
          name="keywords"
          content="Kalyanram Akula certifications, Kalyanram Akula achievements, AI ML certifications, Machine Learning certifications, Data Science certifications, Python certifications, software development achievements, Computer Science"
        />

        <meta name="author" content="Kalyanram Akula" />
        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://www.kalyanramakula.me/certifications"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.kalyanramakula.me/certifications"
        />
        <meta
          property="og:title"
          content="Certifications & Achievements | Kalyanram Akula"
        />
        <meta
          property="og:description"
          content="Explore Kalyanram Akula's certifications, technical achievements, and recognition across AI/ML, Data Science, and software development."
        />
        <meta
          property="og:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Certifications & Achievements | Kalyanram Akula"
        />
        <meta
          name="twitter:description"
          content="Explore Kalyanram Akula's professional certifications, technical achievements, and recognition."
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
            Recognition
          </p>
          <h1 className="section-title gradient-text inline-block">
            Certifications & Achievements
          </h1>
        </motion.div>

        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8 flex items-center gap-3"
          >
            <FiAward className="text-neon-cyan" /> Certifications
          </motion.h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card p-5 flex items-start gap-4 group"
              >
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-blue/20 text-neon-cyan shrink-0">
                  <FiAward size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-neon-blue mb-1">{cert.issuer}</p>
                  <p className="text-xs text-gray-500">{cert.date}</p>
                </div>
                <a
                  href={cert.credential}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-gray-400 hover:text-neon-cyan hover:bg-neon-cyan/10 transition-all shrink-0"
                >
                  <FiExternalLink size={16} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8 flex items-center gap-3"
          >
            <FiZap className="text-neon-green" /> Achievements
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((ach, index) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card p-5 group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <FiStar className="text-neon-green" size={18} />
                  <span className="text-xs font-mono text-neon-green">
                    {ach.year}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm mb-2">
                  {ach.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-500 leading-relaxed">
                  {ach.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
