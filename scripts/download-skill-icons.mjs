
import fs from 'node:fs';
import path from 'node:path';
import * as simpleIcons from 'simple-icons';

const outputDir = path.resolve('public/tech-icons');

fs.mkdirSync(outputDir, { recursive: true });

// Match a brand slug against the installed Simple Icons catalog.
const catalog = Object.values(simpleIcons).filter(
  (icon) => icon && typeof icon === 'object' && icon.slug && icon.path
);

const icons = {
  // Programming languages
  python: ['python'],
  javascript: ['javascript'],
  c: ['c'],
  cplusplus: ['cplusplus'],
  java: ['java'],

  // Web development
  html5: ['html5'],
  css3: ['css3'],
  react: ['react'],
  nodedotjs: ['nodedotjs'],
  flask: ['flask'],
  fastapi: ['fastapi'],

  // Databases
  mysql: ['mysql'],
  postgresql: ['postgresql'],
  mongodb: ['mongodb'],

  // Tools
  git: ['git'],
  github: ['github'],
  docker: ['docker'],
  jupyter: ['jupyter'],
  streamlit: ['streamlit'],

  // Machine learning
  scikitlearn: ['scikitlearn'],
  tensorflow: ['tensorflow'],
  keras: ['keras'],
  pytorch: ['pytorch'],
  opencv: ['opencv'],
  pandas: ['pandas'],
  numpy: ['numpy'],

  // Generative AI brands
  openai: ['openai'],
  gemini: ['googlegemini', 'google-gemini'],
  anthropic: ['anthropic'],
  langchain: ['langchain'],
  langgraph: ['langgraph'],
};

const missing = [];

for (const [filename, candidates] of Object.entries(icons)) {
  if (filename === 'java') {
    continue; // Java is downloaded from Devicon below.
  }

  const icon = catalog.find((item) =>
    candidates.includes(item.slug)
  );

  if (!icon) {
    missing.push(`${filename}: ${candidates.join(', ')}`);
    continue;
  }

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 24 24"
     fill="#${icon.hex}">
  <path d="${icon.path}"/>
</svg>`.trim();

  fs.writeFileSync(
    path.join(outputDir, `${filename}.svg`),
    svg
  );

  console.log(`Downloaded: ${filename}.svg`);
}

// Java's recognizable coffee-cup logo from Devicon.
const javaUrl =
  'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg';

try {
  const response = await fetch(javaUrl);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const javaSvg = await response.text();

  if (!javaSvg.includes('<svg')) {
    throw new Error('Invalid SVG received');
  }

  fs.writeFileSync(
    path.join(outputDir, 'java.svg'),
    javaSvg
  );

  console.log('Downloaded: java.svg');
} catch (error) {
  missing.push(`java: ${error.message}`);
}

console.log('\nIcon generation completed.');
console.log(`Assets directory: ${outputDir}`);

if (missing.length) {
  console.log('\nIcons requiring a fallback or manual download:');
  missing.forEach((item) => console.log(`- ${item}`));
}
