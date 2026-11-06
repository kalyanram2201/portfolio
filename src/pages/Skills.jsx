import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  FiCode,
  FiGlobe,
  FiDatabase,
  FiTool,
  FiCpu,
  FiBookOpen,
} from "react-icons/fi";
import { skillCategories } from "../data/skills";
import SkillBar from "../components/SkillBar";

const iconMap = {
  code: FiCode,
  globe: FiGlobe,
  database: FiDatabase,
  wrench: FiTool,
  brain: FiCpu,
  "brain-circuit": FiCpu,
  book: FiBookOpen,
};

export default function Skills() {
  return (
    <>
      <Helmet>
        <title>Skills & Expertise | Kalyanram Akula</title>

        <meta
          name="description"
          content="Explore Kalyanram Akula's technical skills in AI/ML, Machine Learning, Deep Learning, Python, React, Full Stack Development, databases, and core computer science."
        />

        <meta
          name="keywords"
          content="Kalyanram Akula skills, AI ML skills, Machine Learning, Deep Learning, Python, React, Full Stack Development, Data Science, SQL, MongoDB, TensorFlow, PyTorch, JavaScript, C++, Computer Science"
        />

        <meta name="author" content="Kalyanram Akula" />
        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://www.kalyanramakula.me/skills" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.kalyanramakula.me/skills"
        />
        <meta
          property="og:title"
          content="Skills & Expertise | Kalyanram Akula"
        />
        <meta
          property="og:description"
          content="Explore Kalyanram Akula's technical expertise across AI/ML, Deep Learning, Full Stack Development, Data Science, and core computer science."
        />
        <meta
          property="og:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Skills & Expertise | Kalyanram Akula"
        />
        <meta
          name="twitter:description"
          content="Explore Kalyanram Akula's skills in AI/ML, Deep Learning, Full Stack Development, Data Science, and software engineering."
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
            What I Work With
          </p>
          <h1 className="section-title gradient-text inline-block">
            Skills & Expertise
          </h1>
          <p className="section-subtitle mx-auto mt-4">
            A comprehensive overview of my technical toolkit across AI/ML, web
            development, and core CS.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => {
            const Icon = iconMap[category.icon] || FiCode;
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                className="glass-card p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-blue/20 text-neon-cyan">
                    <Icon size={22} />
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                    {category.category}
                  </h2>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={catIndex * 0.1 + skillIndex * 0.05}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
