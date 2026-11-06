import { useState } from "react";
import { motion } from "framer-motion";

import {
  FiCode,
  FiDatabase,
  FiCpu,
  FiBookOpen,
  FiBarChart2,
  FiLayers,
  FiActivity,
  FiGitBranch,
  FiMessageSquare,
  FiZap,
  FiSearch,
} from "react-icons/fi";

// All these assets are stored locally in public/tech-icons/
const logoMap = {
  // Programming languages
  Python: ["python"],
  Java: ["java"],
  C: ["c"],
  "C++": ["cplusplus"],
  JavaScript: ["javascript"],
  SQL: [],

  // Web development
  HTML: ["html5"],
  CSS: ["css3"],
  React: ["react"],
  "React.js": ["react"],
  "Node.js": ["nodedotjs"],
  Flask: ["flask"],
  FastAPI: ["fastapi"],

  // Databases
  MySQL: ["mysql"],
  PostgreSQL: ["postgresql"],
  MongoDB: ["mongodb"],

  // Tools
  Git: ["git"],
  GitHub: ["github"],
  Docker: ["docker"],
  "Jupyter Notebook": ["jupyter"],
  Streamlit: ["streamlit"],

  // Machine learning
  "Scikit-learn": ["scikitlearn"],
  "TensorFlow & Keras": ["tensorflow", "keras"],
  TensorFlow: ["tensorflow"],
  Keras: ["keras"],
  PyTorch: ["pytorch"],
  OpenCV: ["opencv"],
  "Pandas & NumPy": ["pandas", "numpy"],
  Pandas: ["pandas"],
  NumPy: ["numpy"],

  // Generative AI brands
  "Gemini API": ["gemini"],
  "Google Gemini": ["gemini"],
  OpenAI: ["openai"],
  Claude: ["anthropic"],
  Anthropic: ["anthropic"],
  LangChain: ["langchain"],
  LangGraph: ["langgraph"],
};

// Concepts that do not have an official product logo
const conceptIcons = {
  "Machine Learning": FiCpu,
  "Deep Learning": FiLayers,
  "Generative AI": FiZap,
  "Large Language Models": FiMessageSquare,
  LLMs: FiMessageSquare,
  "Retrieval-Augmented Generation": FiSearch,
  RAG: FiSearch,
  "Prompt Engineering": FiMessageSquare,
  "Agentic AI": FiGitBranch,
  "AI Agents": FiGitBranch,

  CNNs: FiActivity,
  NLP: FiMessageSquare,
  "Computer Vision": FiActivity,
  "Data Preprocessing": FiLayers,
  EDA: FiBarChart2,

  "Data Structures & Algorithms": FiGitBranch,
  DSA: FiGitBranch,
  "Object-Oriented Programming": FiCode,
  OOP: FiCode,
  DBMS: FiDatabase,
  "Operating Systems": FiCpu,
  "Computer Networks": FiGitBranch,
  MLOps: FiGitBranch,
  "REST APIs": FiCode,
};

// Subtle background colors for concept icons
const conceptColors = {
  "Generative AI": "#a78bfa",
  "Large Language Models": "#22d3ee",
  LLMs: "#22d3ee",
  "Retrieval-Augmented Generation": "#60a5fa",
  RAG: "#60a5fa",
  "Prompt Engineering": "#c084fc",
  "Agentic AI": "#34d399",
  "AI Agents": "#34d399",
  "Machine Learning": "#22d3ee",
  "Deep Learning": "#818cf8",
};

export default function SkillBar({ name, level, delay = 0 }) {
  const [failedLogos, setFailedLogos] = useState([]);

  const logos = logoMap[name] || [];
  const availableLogos = logos.filter((logo) => !failedLogos.includes(logo));

  const ConceptIcon = conceptIcons[name] || FiBookOpen;
  const conceptColor = conceptColors[name] || "#22d3ee";

  const showFallback = availableLogos.length === 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          {showFallback ? (
            <div className="w-5 h-5 flex items-center justify-center shrink-0">
              <ConceptIcon size={18} style={{ color: conceptColor }} />
            </div>
          ) : (
            <div className="flex items-center gap-1.5 shrink-0">
              {availableLogos.map((logo) => (
                <img
                  key={logo}
                  src={`/tech-icons/${logo}.svg`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="w-5 h-5 object-contain"
                  onError={() => {
                    setFailedLogos((previous) =>
                      previous.includes(logo) ? previous : [...previous, logo],
                    );
                  }}
                />
              ))}
            </div>
          )}

          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
            {name}
          </span>
        </div>

        <span className="text-xs font-mono text-neon-cyan shrink-0">
          {level}%
        </span>
      </div>

      <div className="h-2 bg-gray-200 dark:bg-dark-600 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay,
            ease: "easeOut",
          }}
          className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-blue"
        />
      </div>
    </div>
  );
}
