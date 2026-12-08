import type { ProjectEntry } from '@types';

export const PROJECTS_CONTENT: ProjectEntry[] = [
  {
    id: 'split-or-steal',
    name: 'Split or Steal',
    tagline: 'GAME SHOW BLUFFING SIM',
    description:
      'A pass-and-play TV game show simulation inspired by Golden Balls, featuring jackpot building, scramble tumbler rounds, private hidden choices, and high-stakes split-or-steal reveals.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion'],
    liveUrl: 'https://goldenspheres.vercel.app',
    githubUrl: 'https://github.com/KairavGala/Split-Or-Steal',
  },
  {
    id: 'cipher-scope',
    name: 'Cipher Scope',
    tagline: 'OFFLINE CRYPTOGRAPHY LAB',
    description:
      'An offline-first, zero-API cryptographic investigation lab with 87 registered algorithms spanning classical ciphers, Enigma-style rotor machines, modern format inspection, and local document ingestion.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'PWA', 'Web Workers'],
    liveUrl: 'https://cipherscope-labs.vercel.app',
    githubUrl: 'https://github.com/KairavGala/Cipher-Scope',
    featured: true,
  },
  {
    id: 'whatif-lab',
    name: 'WhatIf Lab',
    tagline: 'SCENARIO SIMULATION LAB',
    description:
      'A deterministic what-if simulation and API reliability lab where numerical outcomes are computed strictly by a validated simulation engine while Gemini assists with scenario interpretation and explanations.',
    techStack: ['React', 'TypeScript', 'Zod', 'Gemini API', 'Vercel Serverless'],
    liveUrl: 'https://try-what-if-lab.vercel.app',
    githubUrl: 'https://github.com/KairavGala/WhatIf-API-Lab',
  },
  {
    id: 'realitycheck',
    name: 'RealityCheck',
    tagline: 'LIFE & DECISION SIMULATOR',
    description:
      'An AI-assisted career, financial, and life decision simulator featuring grounded modeling, interactive sensitivity controls, and multi-scenario visual projections.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'Recharts', 'Zod'],
    liveUrl: 'https://realitycheck-labs.vercel.app',
    githubUrl: 'https://github.com/KairavGala/Realitycheck',
  },
  {
    id: 'rulebreakers',
    name: 'Rulebreakers',
    tagline: 'RULE-BENDING STRATEGY CHESS',
    description:
      'A handcrafted turn-based strategy chess game where players play rule cards to rewrite the rules of the battlefield, complete with a Web Worker AI opponent, challenges, and match replays.',
    techStack: ['React', 'TypeScript', 'Web Workers', 'Vitest'],
    liveUrl: 'https://rulebreakers-game.vercel.app',
    githubUrl: 'https://github.com/KairavGala/rulebreakers',
    featured: true,
  },
  {
    id: 'data-detective',
    name: 'Data Detective',
    tagline: 'FORENSIC DATA WORKSPACE',
    description:
      'A forensic data investigation platform that turns CSV and Excel datasets into statistical analyses, interactive charts, and evidence-backed PDF investigation reports.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express', 'PapaParse', 'jsPDF'],
    liveUrl: 'https://data-detective-labs.vercel.app',
    githubUrl: 'https://github.com/KairavGala/Data-Detective',
  },
  {
    id: 'designdna',
    name: 'DesignDNA',
    tagline: 'SCREENSHOT TO DESIGN SYSTEM',
    description:
      'An AI-powered visual intelligence studio that deconstructs website screenshots using canvas pixel sampling and Gemini analysis into normalized design tokens, anatomy boards, and CSS/JSON/PDF exports.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express', 'HTML5 Canvas', 'jsPDF'],
    liveUrl: 'https://designdna-labs.vercel.app',
    githubUrl: 'https://github.com/KairavGala/designdna',
    featured: true,
  },
  {
    id: 'codeflow',
    name: 'CodeFlow',
    tagline: 'JS EXECUTION VISUALIZER',
    description:
      'An interactive JavaScript execution visualizer powered by a deterministic Babel AST interpreter in a Web Worker, showing call stacks, lexical scopes, and heap memory alongside a telemetry-grounded AI tutor.',
    techStack: ['React', 'TypeScript', 'Monaco Editor', 'Babel AST', 'Web Workers', 'Zustand'],
    liveUrl: 'https://code-floww.vercel.app',
    githubUrl: 'https://github.com/KairavGala/CodeFlow',
    featured: true,
  },
  {
    id: 'project-december',
    name: 'Project December',
    tagline: 'OFFLINE JEE PREP COCKPIT',
    description:
      'A personal, offline-first operating system for JEE preparation built to track what to study, what to revise, and what is slipping with local browser persistence.',
    techStack: ['JavaScript', 'Tailwind CSS', 'localStorage'],
    liveUrl: 'https://project-december.vercel.app',
    githubUrl: 'https://github.com/KairavGala/Project-December',
  },
  {
    id: 'veyra',
    name: 'Veyra',
    tagline: 'GESTURE-CONTROLLED MUSIC PLAYGROUND',
    description:
      'A webcam gesture-controlled musical instrument and creative playground with virtual guitar and freeform strings, sampled and synthesized voices, effects racks, and multitrack WAV export.',
    techStack: ['Vanilla JavaScript', 'HTML/CSS', 'Web Audio API', 'MediaPipe', 'HTML5 Canvas', 'Node.js'],
    liveUrl: 'https://veyra-labss.vercel.app/',
    githubUrl: 'https://github.com/KairavGala/AirStrings',
    featured: true,
  },
];
