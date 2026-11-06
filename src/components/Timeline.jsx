
import { motion } from "framer-motion";

const getBadgeStyle = (type) => {
  const normalizedType = (type || "").toLowerCase();

  if (normalizedType.includes("founder") || normalizedType.includes("entrepreneur")) {
    return "bg-neon-purple/10 text-neon-purple border-neon-purple/20";
  }

  if (normalizedType.includes("freelance")) {
    return "bg-neon-green/10 text-neon-green border-neon-green/20";
  }

  return "bg-neon-cyan/10 text-neon-cyan border-neon-cyan/20";
};

export default function Timeline({ items = [], type = "experience" }) {
  const isExperience = type === "experience";

  if (!items.length) {
    return (
      <p className="text-center text-gray-500 dark:text-gray-400 py-8">
        No {isExperience ? "experience" : "education"} details available.
      </p>
    );
  }

  return (
    <div className="relative">
      {/* Timeline vertical line */}
      <div
        className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 ${
          isExperience
            ? "bg-gradient-to-b from-neon-cyan via-neon-blue to-neon-purple"
            : "bg-gradient-to-b from-neon-green via-neon-cyan to-neon-green"
        } md:-translate-x-0.5`}
      />

      {items.map((item, index) => {
        const isLeft = index % 2 === 0;

        return (
          <motion.div
            key={item.id ?? `${type}-${index}`}
            initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
            className={`relative flex items-start gap-6 mb-12 ${
              isLeft ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Timeline marker */}
            <div
              className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-4 border-dark-900 -translate-x-1/2 z-10 neon-glow ${
                isExperience ? "bg-neon-cyan" : "bg-neon-green"
              }`}
            />

            {/* Content */}
            <div
              className={`flex-1 pl-12 md:pl-0 ${
                isLeft ? "md:pr-12 md:text-right" : "md:pl-12"
              }`}
            >
              <div className="glass-card p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neon-cyan/30">
                {isExperience ? (
                  <>
                    {/* Experience type */}
                    {item.type && (
                      <span
                        className={`inline-block px-3 py-1 text-xs font-medium rounded-full border mb-3 ${getBadgeStyle(
                          item.type
                        )}`}
                      >
                        {item.type}
                      </span>
                    )}

                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      {item.role}
                    </h3>

                    <p className="text-sm text-neon-blue font-medium mb-1">
                      {item.company}
                    </p>

                    <p className="text-xs text-gray-500 dark:text-gray-500 mb-3">
                      {item.duration}
                    </p>

                    {/* Responsibilities */}
                    {item.description?.length > 0 && (
                      <ul
                        className={`space-y-2 ${
                          isLeft ? "md:text-left" : ""
                        }`}
                      >
                        {item.description.map((desc, i) => (
                          <li
                            key={i}
                            className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2"
                          >
                            <span className="text-neon-cyan mt-1 shrink-0">
                              &#9656;
                            </span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Technology tags */}
                    {item.tags?.length > 0 && (
                      <div
                        className={`flex flex-wrap gap-2 mt-4 ${
                          isLeft ? "md:justify-end" : ""
                        }`}
                      >
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 text-xs font-medium rounded-full bg-gray-200 dark:bg-dark-600/50 text-gray-700 dark:text-gray-400 border border-gray-300 dark:border-gray-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {/* Education */}
                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      {item.degree}
                    </h3>

                    <p className="text-sm text-neon-blue font-medium mb-1">
                      {item.institution}
                    </p>

                    <p className="text-xs text-gray-500 dark:text-gray-500 mb-3">
                      {item.duration}
                    </p>

                    {item.score && (
                      <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-neon-green/10 text-neon-green border border-neon-green/20">
                        {item.score}
                      </span>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Opposite side spacing on desktop */}
            <div className="hidden md:block flex-1" />
          </motion.div>
        );
      })}
    </div>
  );
}
