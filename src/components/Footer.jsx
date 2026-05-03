import { FiGithub, FiLinkedin, FiMail, FiCode } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 dark:border-dark-600 bg-white/50 dark:bg-dark-800/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center text-dark-900 font-bold text-sm">
              K
            </div>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              Kalyanram Akula
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/kalyanram2201"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-gray-500 hover:text-neon-cyan hover:bg-neon-cyan/10 transition-all"
            >
              <FiGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/kalyanram-akula"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-gray-500 hover:text-neon-blue hover:bg-neon-blue/10 transition-all"
            >
              <FiLinkedin size={20} />
            </a>
            <a
              href="https://leetcode.com/u/kalyanram_2201"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-gray-500 hover:text-neon-green hover:bg-neon-green/10 transition-all"
            >
              <FiCode size={20} />
            </a>
            <a
              href="mailto:kalyanramakula2201@gmail.com"
              className="p-2 rounded-lg text-gray-500 hover:text-neon-pink hover:bg-neon-pink/10 transition-all"
            >
              <FiMail size={20} />
            </a>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-500">
            &copy; {currentYear} Kalyanram. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
