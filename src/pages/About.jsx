import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiMapPin, FiMail, FiPhone, FiBookOpen, FiTarget, FiHeart } from 'react-icons/fi';
import { education } from '../data/experience';

export default function About() {
  return (
    <>
      <Helmet>
        <title>About | Kalyanram Akula</title>
        <meta name="description" content="Learn more about Kalyanram Akula - his background, education, and passion for AI/ML and full stack development." />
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
                I&apos;m Kalyanram Akula, a Computer Science Engineering student at MVSR
                Engineering College with a CGPA of 9.27/10. I&apos;m passionate about
                building intelligent systems that solve real-world problems.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                My journey spans across AI/ML Engineering, Full Stack Development,
                and Data Science. From building AI-powered agricultural platforms to
                creating student performance trackers, I love turning ideas into
                impactful products.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Currently working as an AI/ML Intern at Shamgar Software Solutions,
                where I build ML pipelines and integrate models into real-time
                applications. I&apos;m always eager to learn, collaborate, and push
                the boundaries of what technology can achieve.
              </p>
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
                      <span className="text-xs text-gray-500">{edu.duration}</span>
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
                  Build AI solutions that create real impact
                </p>
              </div>
              <div className="glass-card p-5 text-center">
                <FiHeart className="text-neon-pink mx-auto mb-2" size={24} />
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                  My Passion
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  Learning, building, and sharing knowledge
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
