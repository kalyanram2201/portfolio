import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useParams, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiClock,
  FiCalendar,
  FiShare2,
  FiChevronRight,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { blogPosts } from "../data/blog";

export default function BlogPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const post = blogPosts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <section className="section-container pt-28">
        <div className="text-center py-20">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Blog Post Not Found
          </h1>
          <button
            onClick={() => navigate("/blog")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-neon-cyan text-dark-900 font-semibold rounded-lg hover:bg-neon-blue transition"
          >
            <FiArrowLeft /> Back to Blog
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | Kalyanram Akula</title>

        <meta name="description" content={post.excerpt} />

        <meta name="keywords" content={post.tags.join(", ")} />

        <meta name="author" content="Kalyanram Akula" />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href={`https://www.kalyanramakula.me/blog/${post.id}`}
        />

        {/* Open Graph */}
        <meta property="og:type" content="article" />

        <meta
          property="og:url"
          content={`https://www.kalyanramakula.me/blog/${post.id}`}
        />

        <meta property="og:title" content={post.title} />

        <meta property="og:description" content={post.excerpt} />

        <meta property="og:image" content={post.image} />

        <meta property="og:site_name" content="Kalyanram Akula" />

        <meta property="article:author" content="Kalyanram Akula" />

        <meta property="article:published_time" content={post.date} />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />

        <meta name="twitter:title" content={post.title} />

        <meta name="twitter:description" content={post.excerpt} />

        <meta name="twitter:image" content={post.image} />

        {/* Article Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            image: [post.image],
            author: {
              "@type": "Person",
              name: "Kalyanram Akula",
              url: "https://www.kalyanramakula.me/about",
            },
            publisher: {
              "@type": "Person",
              name: "Kalyanram Akula",
              url: "https://www.kalyanramakula.me/",
            },
            datePublished: post.date,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://www.kalyanramakula.me/blog/${post.id}`,
            },
            keywords: post.tags.join(", "),
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900">
        {/* Header Image Section - Fixed with proper spacing */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-80 overflow-hidden mt-20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/20 to-neon-blue/20 mix-blend-overlay z-10" />
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-100/90 dark:to-dark-900/90 z-20" />

          {/* Back Button - Positioned better */}
          <button
            onClick={() => navigate("/blog")}
            className="absolute top-6 left-6 z-30 glass-card p-3 hover:bg-white/30 dark:hover:bg-white/20 transition-all group backdrop-blur-md"
          >
            <FiArrowLeft className="text-white text-xl group-hover:text-neon-cyan transition" />
          </button>
        </motion.div>

        {/* Main Content - Better Layout */}
        <section className="relative z-20 px-6 py-16 sm:pl-20 lg:pl-28 max-w-6xl mx-auto">
          <div className="flex flex-col gap-3 mb-8">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-neon-cyan mb-2">
                Article outline
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white max-w-3xl">
                Read this article comfortably with a lightweight left outline.
              </h2>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="fixed left-6 top-32 z-50 inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-white/95 dark:bg-dark-900/95 px-4 py-3 text-sm font-semibold text-neon-cyan shadow-sm hover:bg-neon-cyan/10 transition backdrop-blur"
          >
            {sidebarOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            {sidebarOpen ? "Close Outline" : "Open Outline"}
          </button>

          <aside
            className={`fixed inset-y-0 left-0 z-40 w-72 overflow-y-auto border-r border-gray-200 bg-white dark:border-dark-700 dark:bg-dark-900 p-6 shadow-2xl transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
          >
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">
                  Article menu
                </p>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Sections
                </h3>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="rounded-full p-2 text-gray-500 hover:text-neon-cyan transition"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="space-y-5">
              <div className="rounded-3xl bg-gray-50 p-4 dark:bg-dark-800 border border-gray-200 dark:border-dark-700">
                <p className="text-xs uppercase tracking-[0.25em] text-gray-500 dark:text-gray-400 mb-3">
                  Quick facts
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Sections
                    </span>
                    <span className="font-semibold text-neon-cyan">
                      {post.content.sections.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Tags
                    </span>
                    <span className="font-semibold text-neon-cyan">
                      {post.tags.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Read time
                    </span>
                    <span className="font-semibold text-neon-cyan">
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-gray-50 p-4 dark:bg-dark-800 border border-gray-200 dark:border-dark-700">
                <p className="text-xs uppercase tracking-[0.25em] text-gray-500 dark:text-gray-400 mb-3">
                  Jump to section
                </p>
                <nav className="space-y-2 text-sm">
                  {post.content.sections.map((section, index) => (
                    <button
                      key={section.title}
                      onClick={() => {
                        const el = document.getElementById(`section-${index}`);
                        if (el)
                          el.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                      }}
                      className="w-full rounded-2xl px-3 py-2 text-left text-gray-700 dark:text-gray-200 transition hover:bg-neon-cyan/10 dark:hover:bg-neon-cyan/15"
                    >
                      {section.title}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="rounded-3xl bg-gray-50 p-4 dark:bg-dark-800 border border-gray-200 dark:border-dark-700">
                <p className="text-xs uppercase tracking-[0.25em] text-gray-500 dark:text-gray-400 mb-3">
                  Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-neon-cyan/10 px-3 py-1 text-xs font-semibold text-neon-cyan"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {sidebarOpen && (
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-30 bg-black/20"
            />
          )}

          <div className="relative mx-auto max-w-3xl lg:ml-72">
            {/* Title & Metadata */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-16"
            >
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {post.tags.map((tag, idx) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-full bg-gradient-to-r from-neon-cyan/20 to-neon-blue/20 text-neon-cyan border border-neon-cyan/50 hover:border-neon-cyan hover:bg-neon-cyan/30 transition"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>

              {/* Main Title */}
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-8 leading-tight max-w-3xl">
                <span className="bg-gradient-to-r from-neon-cyan via-neon-blue to-purple-500 bg-clip-text text-transparent">
                  {post.title}
                </span>
              </h1>

              {/* Post Metadata Row */}
              <div className="flex flex-wrap items-center gap-8 mb-8 pb-8 border-b-2 border-gradient-to-r from-neon-cyan/30 to-transparent dark:border-neon-cyan/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center">
                    <FiCalendar size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Published
                    </p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {post.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-blue to-purple-500 flex items-center justify-center">
                    <FiClock size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Read Time
                    </p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {post.readTime}
                    </p>
                  </div>
                </div>

                <button className="ml-auto flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-neon-cyan/10 to-neon-blue/10 hover:from-neon-cyan/20 hover:to-neon-blue/20 border border-neon-cyan/50 text-neon-cyan font-semibold transition">
                  <FiShare2 size={16} />
                  Share
                </button>
              </div>
            </motion.div>

            {/* Intro Section - Special Styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-20 grid md:grid-cols-12 gap-8"
            >
              <div className="md:col-span-3 hidden md:flex flex-col gap-4">
                <div className="relative h-48 rounded-xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-neon-blue/20" />
                  <div className="w-full h-full flex items-center justify-center text-5xl font-black text-neon-cyan">
                    {post.id}
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 font-bold">
                    Article Stats
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Sections
                      </span>
                      <span className="font-bold text-neon-cyan">
                        {post.content.sections.length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Categories
                      </span>
                      <span className="font-bold text-neon-cyan">
                        {post.tags.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-9">
                <div className="relative">
                  <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-neon-cyan to-neon-blue rounded-full" />
                  <p className="text-lg md:text-xl text-gray-800 dark:text-gray-200 leading-relaxed font-light italic pl-6 max-w-3xl">
                    {post.content.intro}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Sections */}
            <div className="space-y-16">
              {post.content.sections.map((section, index) => (
                <motion.section
                  id={`section-${index}`}
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="group"
                >
                  <div className="grid md:grid-cols-12 gap-8 items-start">
                    {/* Section Counter */}
                    <div className="md:col-span-2 hidden md:flex flex-col gap-4">
                      <div className="relative">
                        <div className="text-6xl font-black text-neon-cyan/20 group-hover:text-neon-cyan/40 transition-colors">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                        <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-neon-cyan/20 to-neon-blue/20 rounded-lg -rotate-12 group-hover:rotate-0 transition-transform" />
                      </div>
                    </div>

                    {/* Section Content */}
                    <div className="md:col-span-10">
                      {/* Title with underline */}
                      <div className="mb-6">
                        <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-4">
                          {section.title}
                        </h3>
                        <div className="flex gap-2">
                          <div className="w-12 h-1 bg-gradient-to-r from-neon-cyan to-neon-blue rounded-full" />
                          <div className="w-6 h-1 bg-gradient-to-r from-neon-blue to-purple-500 rounded-full" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-5 rounded-3xl border border-gray-200 bg-white/90 p-6 text-base leading-relaxed text-gray-700 shadow-sm dark:border-dark-700 dark:bg-dark-900/95 dark:text-gray-300">
                        {section.content
                          .split("\n\n")
                          .map((paragraph, pIndex) => (
                            <div key={pIndex} className="whitespace-pre-wrap">
                              {paragraph}
                            </div>
                          ))}
                      </div>

                      {/* Section Divider */}
                      {index < post.content.sections.length - 1 && (
                        <div className="mt-12 pt-12 flex items-center gap-4">
                          <div className="flex-1 h-px bg-gradient-to-r from-neon-cyan/50 to-transparent" />
                          <FiChevronRight className="text-neon-cyan text-2xl" />
                          <div className="flex-1 h-px bg-gradient-to-l from-neon-cyan/50 to-transparent" />
                        </div>
                      )}
                    </div>
                  </div>
                </motion.section>
              ))}
            </div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-32 pt-20 border-t-2 border-gradient-to-r from-neon-cyan/30 to-transparent dark:border-neon-cyan/20"
            >
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neon-cyan/10 via-neon-blue/5 to-purple-500/5 border border-neon-cyan/20 p-12 md:p-16">
                {/* Animated background elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl -mr-48 -mt-48" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl -ml-48 -mb-48" />

                <div className="relative z-10 text-center">
                  <h3 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
                    Ready to Build Something Great?
                  </h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
                    Explore more projects, dive into my portfolio, or let's
                    discuss how I can help with your next ambitious project.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate("/blog")}
                      className="px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-blue text-dark-900 font-bold rounded-xl hover:shadow-lg hover:shadow-neon-cyan/50 transition-all"
                    >
                      ← Back to Blog
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate("/projects")}
                      className="px-8 py-4 border-2 border-neon-cyan text-neon-cyan font-bold rounded-xl hover:bg-neon-cyan/10 transition-all group flex items-center gap-2"
                    >
                      View Projects
                      <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Related Posts */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-32"
            >
              <div className="mb-12">
                <h3 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-2">
                  More Articles
                </h3>
                <div className="w-20 h-1.5 bg-gradient-to-r from-neon-cyan via-neon-blue to-transparent rounded-full" />
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {blogPosts
                  .filter((p) => p.id !== post.id)
                  .slice(0, 2)
                  .map((relatedPost, idx) => (
                    <motion.div
                      key={relatedPost.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                      whileHover={{ y: -8 }}
                      onClick={() => navigate(`/blog/${relatedPost.id}`)}
                      className="group cursor-pointer"
                    >
                      <div className="relative overflow-hidden rounded-2xl h-48 mb-6">
                        <img
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-900/60 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                      </div>

                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {relatedPost.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 text-xs font-bold uppercase tracking-wider rounded bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-neon-cyan transition-colors">
                          {relatedPost.title}
                        </h4>

                        <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
                          {relatedPost.excerpt}
                        </p>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-dark-700">
                          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                            <span>{relatedPost.date}</span>
                            <span>•</span>
                            <span>{relatedPost.readTime}</span>
                          </div>
                          <FiChevronRight className="text-neon-cyan group-hover:translate-x-2 transition-transform" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
