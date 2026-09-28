import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { experiences, education } from "../data/experience";
import Timeline from "../components/Timeline";

export default function Experience() {
  return (
    <>
      <Helmet>
        <title>Experience & Education | Kalyanram Akula</title>

        <meta
          name="description"
          content="Explore Kalyanram Akula's professional experience, AI/ML internship, education, and technical journey in Computer Science, Machine Learning, and Full Stack Development."
        />

        <meta
          name="keywords"
          content="Kalyanram Akula experience, Kalyanram Akula education, AI ML internship, Machine Learning experience, Computer Science Engineering, Full Stack Development, Data Science"
        />

        <meta name="author" content="Kalyanram Akula" />
        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://www.kalyanramakula.me/experience" />

        {/* Open Graph */}
        <meta property="og:type" content="profile" />
        <meta
          property="og:url"
          content="https://www.kalyanramakula.me/experience"
        />
        <meta
          property="og:title"
          content="Experience & Education | Kalyanram Akula"
        />
        <meta
          property="og:description"
          content="Explore Kalyanram Akula's professional experience, AI/ML internship, education, and technical journey."
        />
        <meta
          property="og:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Experience & Education | Kalyanram Akula"
        />
        <meta
          name="twitter:description"
          content="Explore Kalyanram Akula's AI/ML experience, education, and software development journey."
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
            My Journey
          </p>
          <h1 className="section-title gradient-text inline-block">
            Experience & Education
          </h1>
        </motion.div>

        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8 flex items-center gap-3"
          >
            <span className="w-10 h-0.5 bg-neon-cyan" />
            Work Experience
          </motion.h2>
          <Timeline items={experiences} type="experience" />
        </div>

        <div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8 flex items-center gap-3"
          >
            <span className="w-10 h-0.5 bg-neon-green" />
            Education
          </motion.h2>
          <Timeline items={education} type="education" />
        </div>
      </section>
    </>
  );
}
