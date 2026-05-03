import { motion } from 'framer-motion';

export default function Timeline({ items, type = 'experience' }) {
  return (
    <div className="relative">
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-cyan via-neon-blue to-neon-green md:-translate-x-0.5" />

      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: index * 0.15 }}
          className={`relative flex items-start gap-6 mb-12 ${
            index % 2 === 0
              ? 'md:flex-row'
              : 'md:flex-row-reverse'
          }`}
        >
          <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-neon-cyan border-4 border-dark-900 -translate-x-1/2 z-10 neon-glow" />

          <div className={`flex-1 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
            <div className="glass-card p-5">
              {type === 'experience' ? (
                <>
                  <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 mb-3">
                    {item.type}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                    {item.role}
                  </h3>
                  <p className="text-sm text-neon-blue font-medium mb-1">
                    {item.company}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mb-3">
                    {item.duration}
                  </p>
                  <ul className={`space-y-1.5 ${index % 2 === 0 ? 'md:text-left' : ''}`}>
                    {item.description.map((desc, i) => (
                      <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                        <span className="text-neon-cyan mt-1 shrink-0">&#9656;</span>
                        {desc}
                      </li>
                    ))}
                  </ul>
                  <div className={`flex flex-wrap gap-2 mt-3 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs font-medium rounded-full bg-gray-200 dark:bg-dark-600/50 text-gray-700 dark:text-gray-400 border border-gray-300 dark:border-gray-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                    {item.degree}
                  </h3>
                  <p className="text-sm text-neon-blue font-medium mb-1">
                    {item.institution}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">
                    {item.duration}
                  </p>
                  <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-neon-green/10 text-neon-green border border-neon-green/20">
                    {item.score}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="hidden md:block flex-1" />
        </motion.div>
      ))}
    </div>
  );
}
