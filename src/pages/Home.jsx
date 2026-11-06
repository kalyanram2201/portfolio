import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { TypeAnimation } from "react-type-animation";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import {
  FiGithub,
  FiLinkedin,
  FiArrowDown,
  FiDownload,
  FiCode,
} from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Home() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const particlesOptions = useMemo(
    () => ({
      fullScreen: false,
      background: { color: { value: "transparent" } },
      fpsLimit: 60,
      particles: {
        color: { value: ["#00f5ff", "#00b4ff", "#39ff14"] },
        links: {
          color: "#00f5ff",
          distance: 150,
          enable: true,
          opacity: 0.15,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.8,
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "bounce" },
        },
        number: {
          density: { enable: true, area: 900 },
          value: 50,
        },
        opacity: { value: { min: 0.1, max: 0.4 } },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 3 } },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "grab" },
          onClick: { enable: true, mode: "push" },
        },
        modes: {
          grab: { distance: 140, links: { opacity: 0.3 } },
          push: { quantity: 2 },
        },
      },
      detectRetina: true,
    }),
    [],
  );

  return (
    <>
      <Helmet>
        <title>Kalyanram Akula | AI/ML Engineer & Full Stack Developer</title>

        <meta
          name="description"
          content="Kalyanram Akula is an AI/ML Engineer, Full Stack Developer, and Data Scientist specializing in Machine Learning, Deep Learning, React, Python, and intelligent web applications."
        />

        <meta
          name="keywords"
          content="Kalyanram Akula, AI/ML Engineer, Machine Learning Engineer, Full Stack Developer, Data Scientist, Python Developer, React Developer, Deep Learning, Generative AI, RAG, AI Projects"
        />

        <meta name="author" content="Kalyanram Akula" />

        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://www.kalyanramakula.me/" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kalyanramakula.me/" />
        <meta
          property="og:title"
          content="Kalyanram Akula | AI/ML Engineer & Full Stack Developer"
        />
        <meta
          property="og:description"
          content="Explore Kalyanram Akula's portfolio, AI/ML projects, full-stack applications, technical skills, experience, and certifications."
        />
        <meta
          property="og:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Kalyanram Akula | AI/ML Engineer & Full Stack Developer"
        />
        <meta
          name="twitter:description"
          content="AI/ML Engineer and Full Stack Developer building intelligent systems and modern web applications."
        />
        <meta
          name="twitter:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />
      </Helmet>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {init && (
          <Particles
            id="hero-particles"
            options={particlesOptions}
            className="absolute inset-0 z-0"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/80 dark:via-dark-900/80 to-gray-50 dark:to-dark-900 z-[1]" />

        <div className="relative z-10 section-container text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-neon-cyan via-neon-blue to-neon-green p-1 neon-glow">
              <div className="w-full h-full rounded-full bg-gray-50 dark:bg-dark-900 flex items-center justify-center">
                <span className="text-4xl font-bold gradient-text">KA</span>
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm font-mono text-neon-cyan mb-4 tracking-widest uppercase"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4"
          >
            <span className="gradient-text">Kalyanram</span>{" "}
            <span className="text-gray-900 dark:text-gray-100">Akula</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 h-10"
          >
            <TypeAnimation
              sequence={[
                "AI/ML Engineer",
                2000,
                "Machine Learning Engineer",
                2000,
                "Generative AI & RAG Developer",
                2000,
                "Full Stack Developer",
                2000,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
              className="font-mono"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-gray-500 dark:text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed"
          >
            I build intelligent applications using Machine Learning, Generative
            AI, RAG, Python, React, and modern full-stack technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <Link
              to="/projects"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue text-dark-900 font-semibold hover:opacity-90 transition-opacity neon-glow"
            >
              View My Work
            </Link>

            <a
              href="/Kalyanram_Akula_Resume_Master.pdf"
              download="Kalyanram_Akula_Resume.pdf"
              type="application/pdf"
              className="px-6 py-3 rounded-xl glass border border-neon-cyan/30 text-neon-cyan font-semibold hover:bg-neon-cyan/10 transition-colors flex items-center gap-2"
            >
              <FiDownload size={18} /> Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex items-center justify-center gap-4"
          >
            <a
              href="https://github.com/kalyanram2201"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass hover:bg-neon-cyan/10 text-gray-600 dark:text-gray-400 hover:text-neon-cyan transition-all"
            >
              <FiGithub size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/kalyanram-akula"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass hover:bg-neon-blue/10 text-gray-600 dark:text-gray-400 hover:text-neon-blue transition-all"
            >
              <FiLinkedin size={22} />
            </a>
            <a
              href="https://leetcode.com/u/kalyanram_2201"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass hover:bg-neon-green/10 text-gray-600 dark:text-gray-400 hover:text-neon-green transition-all"
            >
              <FiCode size={22} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <FiArrowDown className="text-neon-cyan" size={24} />
            </motion.div>
          </motion.div>
        </div>
      </section>
      <section className="section-container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">
            AI/ML Engineer & Full Stack Developer
          </h2>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            I specialize in Machine Learning, Deep Learning, Generative AI,
            Retrieval-Augmented Generation (RAG), Python, React, and full-stack
            application development. I enjoy building practical AI-powered
            applications that connect intelligent models with modern web
            technologies and real-world problems.
          </p>
        </div>
      </section>
    </>
  );
}
