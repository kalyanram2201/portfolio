import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import emailjs from "@emailjs/browser";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiCode,
  FiSend,
  FiCheck,
} from "react-icons/fi";

export default function Contact() {
  const formRef = useRef();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  useEffect(() => {
    if (publicKey) {
      emailjs.init(publicKey);
    }
  }, [publicKey]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setError("");

    if (!serviceId || !templateId || !publicKey) {
      setError(
        "EmailJS is not configured. Please add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to your .env file.",
      );
      setSending(false);
      return;
    }

    if (!formRef.current) {
      setError("Form is unavailable. Please refresh the page and try again.");
      setSending(false);
      return;
    }

    emailjs
      .sendForm(serviceId, templateId, formRef.current)
      .then(() => {
        setSent(true);
        setSending(false);
        formRef.current.reset();
        setTimeout(() => setSent(false), 4000);
      })
      .catch((err) => {
        setError(
          err?.text || err?.message
            ? `Something went wrong: ${err.text || err.message}`
            : "Something went wrong. Please try again or email me directly.",
        );
        setSending(false);
      });
  };

  return (
    <>
      <Helmet>
        <title>
          Contact Kalyanram Akula | AI/ML Engineer & Full Stack Developer
        </title>

        <meta
          name="description"
          content="Contact Kalyanram Akula for AI/ML, Full Stack Development, Machine Learning, Data Science, software development, collaborations, and professional opportunities."
        />

        <meta
          name="keywords"
          content="Contact Kalyanram Akula, Kalyanram Akula email, AI ML Engineer, Full Stack Developer, Machine Learning Developer, Data Scientist, software developer, collaboration"
        />

        <meta name="author" content="Kalyanram Akula" />

        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://www.kalyanramakula.me/contact" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />

        <meta
          property="og:url"
          content="https://www.kalyanramakula.me/contact"
        />

        <meta
          property="og:title"
          content="Contact Kalyanram Akula | AI/ML Engineer & Full Stack Developer"
        />

        <meta
          property="og:description"
          content="Get in touch with Kalyanram Akula for AI/ML, Full Stack Development, software projects, collaborations, and professional opportunities."
        />

        <meta
          property="og:image"
          content="https://www.kalyanramakula.me/og-image.png"
        />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="Contact Kalyanram Akula | AI/ML Engineer & Full Stack Developer"
        />

        <meta
          name="twitter:description"
          content="Contact Kalyanram Akula for AI/ML, Full Stack Development, software projects, and professional opportunities."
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
            Let&apos;s Connect
          </p>
          <h1 className="section-title gradient-text inline-block">
            Get In Touch
          </h1>
          <p className="section-subtitle mx-auto mt-4">
            Have a project in mind, an opportunity, or just want to say hello?
            I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="glass-card p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-5">
                Contact Information
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-neon-cyan/10 text-neon-cyan">
                    <FiMail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      Email
                    </p>
                    <a
                      href="mailto:kalyanramakula2201@gmail.com"
                      className="text-sm font-medium text-gray-900 dark:text-gray-100 hover:text-neon-cyan transition-colors"
                    >
                      kalyanramakula2201@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-neon-blue/10 text-neon-blue">
                    <FiPhone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      Phone
                    </p>
                    <a
                      href="tel:+917386333160"
                      className="text-sm font-medium text-gray-900 dark:text-gray-100 hover:text-neon-cyan transition-colors"
                    >
                      +91-7386333160
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-neon-green/10 text-neon-green">
                    <FiMapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      Location
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Telangana, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-5">
                Social Profiles
              </h2>
              <div className="flex gap-3">
                <a
                  href="https://github.com/kalyanram2201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass hover:bg-neon-cyan/10 text-gray-600 dark:text-gray-400 hover:text-neon-cyan transition-all"
                  title="GitHub"
                >
                  <FiGithub size={22} />
                </a>
                <a
                  href="https://www.linkedin.com/in/kalyanram-akula"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass hover:bg-neon-blue/10 text-gray-600 dark:text-gray-400 hover:text-neon-blue transition-all"
                  title="LinkedIn"
                >
                  <FiLinkedin size={22} />
                </a>
                <a
                  href="https://leetcode.com/u/kalyanram_2201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass hover:bg-neon-green/10 text-gray-600 dark:text-gray-400 hover:text-neon-green transition-all"
                  title="LeetCode"
                >
                  <FiCode size={22} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-5">
                Send a Message
              </h2>

              {sent && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 rounded-xl bg-neon-green/10 border border-neon-green/20 text-neon-green text-sm flex items-center gap-2"
                >
                  <FiCheck /> Message sent successfully!
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                >
                  {error}
                </motion.div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-500 mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/30 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-500 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/30 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-500 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/30 transition-colors"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-500 mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/30 transition-colors resize-none"
                    placeholder="Your message..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue text-dark-900 font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 neon-glow"
                >
                  {sending ? (
                    "Sending..."
                  ) : (
                    <>
                      <FiSend size={16} /> Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
