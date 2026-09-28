import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { blogPosts } from "../data/blog";
import BlogCard from "../components/BlogCard";

export default function Blog() {
  return (
    <>
      <Helmet>
        <title>AI/ML & Technology Blog | Kalyanram Akula</title>

        <meta
          name="description"
          content="Read Kalyanram Akula's articles and insights on AI/ML, Machine Learning, Deep Learning, Full Stack Development, Generative AI, RAG, and software engineering."
        />

        <meta
          name="keywords"
          content="Kalyanram Akula blog, AI ML blog, Machine Learning blog, Deep Learning, Generative AI, RAG, Full Stack Development, Python, React, Data Science, software engineering"
        />

        <meta name="author" content="Kalyanram Akula" />
        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://www.kalyanramakula.me/blog" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kalyanramakula.me/blog" />
        <meta
          property="og:title"
          content="AI/ML & Technology Blog | Kalyanram Akula"
        />
        <meta
          property="og:description"
          content="Articles and insights by Kalyanram Akula covering AI/ML, Generative AI, RAG, Full Stack Development, and software engineering."
        />
        <meta
          property="og:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="AI/ML & Technology Blog | Kalyanram Akula"
        />
        <meta
          name="twitter:description"
          content="Explore Kalyanram Akula's articles on AI/ML, Generative AI, RAG, Full Stack Development, and technology."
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
            Thoughts & Insights
          </p>
          <h1 className="section-title gradient-text inline-block">Blog</h1>
          <p className="section-subtitle mx-auto mt-4">
            Sharing my learnings, project experiences, and tech insights with
            the community.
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
