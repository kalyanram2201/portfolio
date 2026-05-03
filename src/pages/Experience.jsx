import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { experiences, education } from '../data/experience';
import Timeline from '../components/Timeline';

export default function Experience() {
  return (
    <>
      <Helmet>
        <title>Experience | Kalyanram Akula</title>
        <meta name="description" content="Professional experience and education history of Kalyanram Akula." />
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
          <h1 className="section-title gradient-text inline-block">Experience & Education</h1>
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
