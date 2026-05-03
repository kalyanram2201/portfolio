import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { blogPosts } from '../data/blog';
import BlogCard from '../components/BlogCard';

export default function Blog() {
  return (
    <>
      <Helmet>
        <title>Blog | Kalyanram Akula</title>
        <meta name="description" content="Articles and insights on AI/ML, full stack development, and tech by Kalyanram Akula." />
      </Helmet>

      <section className="section-container pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-neon-cyan tracking-widest uppercase mb-3">
            Thoughts & Insights
          </p>
          <h1 className="section-title gradient-text inline-block">Blog</h1>
          <p className="section-subtitle mx-auto mt-4">
            Sharing my learnings, project experiences, and tech insights with the community.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>
      </section>
    </>
  );
}
