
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
          content="Explore Kalyanram Akula's professional journey, including AI/ML internships, full-stack development, entrepreneurship, software projects, and Computer Science education."
        />

        <meta
          name="keywords"
          content="Kalyanram Akula, AI Engineer, Machine Learning Engineer, Full Stack Developer, AI ML Intern, Agentic AI, Generative AI, React Native, Software Development, Computer Science Engineering, Founder"
        />

        <meta name="author" content="Kalyanram Akula" />
        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://www.kalyanramakula.me/experience"
        />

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
          content="Discover Kalyanram Akula's experience in AI/ML, full-stack development, software engineering, and entrepreneurship."
        />
        <meta
          property="og:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />
        <meta
          property="og:image:alt"
          content="Kalyanram Akula's professional portfolio"
        />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Experience & Education | Kalyanram Akula"
        />
        <meta
          name="twitter:description"
          content="Explore my professional experience, technical journey, and academic background."
        />
        <meta
          name="twitter:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />
      </Helmet>

      <section className="section-container pt-28">
        {/* Page Heading */}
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

          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            My journey through software development, AI/ML, internships,
            entrepreneurship, and academic learning.
          </p>
        </motion.div>

        {/* Work Experience */}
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

        {/* Education */}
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
