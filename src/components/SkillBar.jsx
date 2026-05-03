import { motion } from 'framer-motion';

export default function SkillBar({ name, level, delay = 0 }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {name}
        </span>
        <span className="text-xs font-mono text-neon-cyan">{level}%</span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-dark-600 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-blue"
        />
      </div>
    </div>
  );
}
