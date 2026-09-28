import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiBookOpen,
  FiTarget,
  FiHeart,
} from "react-icons/fi";
import { education } from "../data/experience";

export default function About() {
  return (
    <>
      <Helmet>
        <title>
          About Kalyanram Akula | AI/ML Engineer & Full Stack Developer
        </title>

        <meta
          name="description"
          content="Learn about Kalyanram Akula, a Computer Science Engineering student and aspiring AI/ML Engineer with experience in Machine Learning, Data Science, Full Stack Development, and intelligent applications."
        />

        <meta
          name="keywords"
          content="About Kalyanram Akula, Kalyanram Akula AI ML, AI/ML Engineer, Machine Learning, Data Science, Full Stack Development, Computer Science Engineer"
        />

        <meta name="author" content="Kalyanram Akula" />

        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://www.kalyanramakula.me/about" />

        {/* Open Graph */}
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://www.kalyanramakula.me/about" />
        <meta
          property="og:title"
          content="About Kalyanram Akula | AI/ML Engineer & Full Stack Developer"
        />
        <meta
          property="og:description"
          content="Learn about Kalyanram Akula's education, background, AI/ML interests, and full-stack development experience."
        />
        <meta
          property="og:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="About Kalyanram Akula | AI/ML Engineer & Full Stack Developer"
        />
        <meta
          name="twitter:description"
          content="Learn about Kalyanram Akula's background, education, AI/ML interests, and software development experience."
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
            Get to Know Me
          </p>
          <h1 className="section-title gradient-text inline-block">About Me</h1>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="glass-card p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Who I Am
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                I’m Kalyanram Akula, a Computer Science Engineering student with
                a strong interest in building technology that goes beyond theory
                and creates real impact. I’m naturally curious about how systems
                work — whether it’s understanding data, designing scalable
                applications, or solving problems with intelligent approaches.
              </p>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Over time, I’ve explored multiple areas including AI/ML,
                full-stack development, and data science. This has helped me
                develop a balanced perspective — not just focusing on models or
                code individually, but understanding how everything connects to
                form complete, usable systems. I enjoy working on projects that
                combine logic, data, and user experience, especially when they
                solve practical challenges.
              </p>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                I’ve worked on projects ranging from AI-driven platforms that
                assist in decision-making to interactive web applications
                designed for real users. These experiences have strengthened my
                ability to take an idea from concept to implementation, while
                paying attention to both performance and usability.
              </p>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                I have completed an AI/ML internship where I worked on building
                machine learning pipelines, handling data, and integrating
                models into real-time applications. This experience gave me
                practical exposure to how intelligent systems are developed and
                deployed beyond a classroom environment.
              </p>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                I’m always looking to improve, explore new technologies, and
                take on challenges that push my thinking. My goal is to build
                systems that are not only technically strong, but also
                meaningful and impactful in real-world scenarios.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                <FiBookOpen className="text-neon-cyan" /> Education
              </h2>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                    className="p-4 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600"
                  >
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-neon-blue">{edu.institution}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-gray-500">
                        {edu.duration}
                      </span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-neon-green/10 text-neon-green">
                        {edu.score}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-5 text-center">
                <FiTarget className="text-neon-cyan mx-auto mb-2" size={24} />
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                  My Mission
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  Build impactful solutions using AI, Data Science, and Web
                  Development.
                </p>
              </div>
              <div className="glass-card p-5 text-center">
                <FiHeart className="text-neon-pink mx-auto mb-2" size={24} />
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                  My Passion
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  Learn, build, and share knowledge.
                </p>
              </div>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Quick Info
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <FiMapPin className="text-neon-cyan shrink-0" size={18} />
                  <span>Telangana, India</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <FiMail className="text-neon-cyan shrink-0" size={18} />
                  <span>kalyanramakula2201@gmail.com</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <FiPhone className="text-neon-cyan shrink-0" size={18} />
                  <span>+91-7386333160</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
