import { motion } from 'framer-motion';
import { FiClock, FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export default function BlogCard({ post, index }) {
  const navigate = useNavigate();

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      onClick={() => navigate(`/blog/${post.id}`)}
      className="group glass-card overflow-hidden cursor-pointer"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
      </div>

      <div className="p-5">
        <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-500 mb-3">
          <span>{post.date}</span>
          <span className="flex items-center gap-1">
            <FiClock size={12} /> {post.readTime}
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-neon-cyan transition-colors">
          {post.title}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs font-medium rounded-full bg-neon-blue/10 text-neon-blue border border-neon-blue/20"
            >
              {tag}
            </span>
          ))}
        </div>

        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-neon-cyan group-hover:gap-3 transition-all">
          Read More <FiArrowRight size={14} />
        </span>
      </div>
    </motion.article>
  );
}
