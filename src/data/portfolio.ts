export interface EngineeringDecision {
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  githubUrl: string;
  githubLabel?: string;
  liveUrl?: string;
  decisions: EngineeringDecision[];
  preview: 'code-reviewer' | 'dp-playground' | 'elder-caregiver';
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  location?: string;
  degree: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface DsaStats {
  profileUrl?: string;
  username?: string;
  stats?: {
    totalSolved: number;
    easy: { solved: number; total: number };
    medium: { solved: number; total: number };
    hard: { solved: number; total: number };
    maxStreak?: string;
    activeDays?: number;
  };
  languages: string[];
  focusAreas: string[];
}

export interface PortfolioConfig {
  name: string;
  monogram: string;
  role: string;
  location: string;
  availability: string;
  intro: string;
  highlights: { label: string; value: string }[];
  links: {
    github: string;
    linkedin: string;
    email: string;
    resume: string;
  };
  projects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  dsa: DsaStats;
}

export const portfolio: PortfolioConfig = {
  name: 'Prikshit Verma',
  monogram: 'PV',
  role: 'Software Development Engineer | CSE (AI & ML)',
  location: 'Himachal Pradesh, India',
  availability: 'Open to SDE Internships',
  intro:
    'B.Tech AI & ML undergraduate at Jaypee University of Information Technology (JUIT), Waknaghat. I build FastAPI backends, PostgreSQL-backed APIs, Python developer tools, and interactive algorithmic learning platforms.',
  highlights: [
    { label: 'University', value: 'JUIT, Waknaghat · B.Tech AI & ML (2025–2029)' },
    { label: 'Academic', value: 'CGPA 7.59 / 10' },
    { label: 'Core Stack', value: 'C++ · Python · FastAPI · PostgreSQL' },
    { label: 'Target', value: 'SDE Internships' },
  ],
  links: {
    github: 'https://github.com/vermaprikshy-cyber',
    linkedin: 'https://linkedin.com/in/prikshit-verma',
    email: 'vermaprikshy@gmail.com',
    resume: '/Prikshit_Verma_Resume.pdf',
  },
  projects: [
    {
      id: 'ai-code-reviewer',
      index: '01',
      title: 'AI Code Reviewer',
      tagline: 'Web application that analyzes Python code with Pylint static analysis.',
      description:
        'A FastAPI-powered web application that accepts Python code, runs Pylint static analysis, and surfaces detected issues alongside concrete improvement suggestions to help developers write cleaner code.',
      stack: ['Python', 'FastAPI', 'Pylint', 'Static Analysis', 'REST API'],
      githubUrl: 'https://github.com/vermaprikshy-cyber/AI-CODE-REVIEWER',
      githubLabel: 'Repository',
      liveUrl: 'https://ai-code-reviewer-zy64.onrender.com',
      decisions: [
        {
          title: 'Deterministic Pylint analysis pipeline',
          detail:
            'Built around Pylint static checks so rule violations, unused bindings, and style diagnostics are surfaced consistently and fast.',
        },
        {
          title: 'Issue-to-suggestion presentation',
          detail:
            'Paired each detected code issue with actionable improvement guidance so users see both what failed and how to refactor it.',
        },
        {
          title: 'FastAPI backend & live deployment',
          detail:
            'Exposed the analysis workflow through a lightweight FastAPI service and deployed the application as a live interactive demo.',
        },
      ],
      preview: 'code-reviewer',
    },
    {
      id: 'dp-playground',
      index: '02',
      title: 'DP Playground',
      tagline: 'Dynamic Programming learning platform organized for theory and practice.',
      description:
        'An interactive dynamic programming learning and practice application structured into Home, Catalogue, LearnDP, and Workspace sections, supported by automated validation tests and developer workflow scripts.',
      stack: ['Python', 'C++', 'Dynamic Programming', 'Automated Tests'],
      githubUrl: 'https://github.com/vermaprikshy-cyber/dp-playground',
      githubLabel: 'Repository',
      liveUrl: 'https://dp-playground-hazel.vercel.app/',
      decisions: [
        {
          title: 'Four-part modular layout',
          detail:
            'Organized the platform into Home, Catalogue, LearnDP, and Workspace sections so problem browsing, intuition building, and practice stay cleanly separated.',
        },
        {
          title: 'Step-by-step recurrence clarity',
          detail:
            'Structured state-table learning around explicit subproblem dependencies so learners can connect transitions directly to base cases.',
        },
        {
          title: 'Validation tests & workflow scripts',
          detail:
            'Added automated tests and project scripts to verify platform behavior and keep local development workflows consistent.',
        },
      ],
      preview: 'dp-playground',
    },
    {
      id: 'elder-caregiver-backend',
      index: '03',
      title: 'Elder-Caregiver Backend',
      tagline: 'Role-based backend API with JWT authentication, PostgreSQL, and Alembic migrations.',
      description:
        'A production-style FastAPI backend featuring bcrypt password hashing, JWT authentication, object-level role authorization across Elder, Caregiver, and Admin accounts, and automated database/auth tests.',
      stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy 2.0', 'Alembic', 'JWT & bcrypt'],
      githubUrl: 'https://github.com/vermaprikshy-cyber',
      githubLabel: 'GitHub Profile',
      decisions: [
        {
          title: 'bcrypt + JWT authentication',
          detail:
            'Implemented user registration and login with bcrypt password hashing and JWT tokens, including a protected /auth/me endpoint.',
        },
        {
          title: 'Object-level role authorization',
          detail:
            'Designed role-based access control for Elder, Caregiver, and Admin users with strict object-level ownership checks.',
        },
        {
          title: 'SQLAlchemy 2.0, Alembic & 20 passing tests',
          detail:
            'Modeled relational schemas with SQLAlchemy 2.0, managed PostgreSQL schema evolution with Alembic migrations, and verified models and auth flows with 20 automated tests.',
        },
      ],
      preview: 'elder-caregiver',
    },
  ],
  skills: [
    {
      category: 'Programming Languages',
      description: 'Core languages used for coursework, algorithms, and backend services.',
      items: ['C', 'C++', 'Python', 'SQL'],
    },
    {
      category: 'Backend & Databases',
      description: 'Building REST APIs and working with relational database systems.',
      items: ['FastAPI', 'DBMS', 'API Keys'],
    },
    {
      category: 'Machine Learning',
      description: 'Foundational ML algorithms and numerical computing in Python.',
      items: ['NumPy', 'Matplotlib', 'Linear Regression', 'PCA', 'Gradient Descent', 'SVM'],
    },
    {
      category: 'Core CS & Tools',
      description: 'Systems foundations, problem solving, and daily engineering workflow tools.',
      items: ['DSA', 'Dynamic Programming', 'OOP', 'Operating Systems (Linux)', 'Git', 'GitHub', 'VS Code'],
    },
  ],
  education: [
    {
      institution: 'Jaypee University of Information Technology (JUIT)',
      location: 'Waknaghat, Himachal Pradesh',
      degree: 'B.Tech in Artificial Intelligence and Machine Learning',
      period: '2025 – 2029 (Expected)',
      score: 'CGPA: 7.59 / 10',
    },
    {
      institution: 'Kendriya Vidyalaya — Class XII (CBSE)',
      degree: 'Mathematics and Computer Science',
      period: '2023',
      score: '75.17%',
    },
    {
      institution: 'Kendriya Vidyalaya — Class X (CBSE)',
      degree: 'Secondary School Examination',
      period: '2021',
      score: '83.6%',
    },
  ],
  certifications: [
    {
      title: 'Fundamentals of Linux',
      issuer: 'Infosys Springboard',
      date: 'Nov 2026',
    },
  ],
  dsa: {
    profileUrl: 'https://leetcode.com/u/Prikshiyyyyyy/',
    username: 'Prikshiyyyyyy',
    stats: {
      totalSolved: 165,
      easy: { solved: 97, total: 850 },
      medium: { solved: 63, total: 1780 },
      hard: { solved: 5, total: 780 },
      maxStreak: '52 days',
      activeDays: 107,
    },
    languages: ['C++', 'Python'],
    focusAreas: [
      'Dynamic Programming',
      'Data Structures & Algorithms',
      'Recursion & Memoization',
      'Trees & Graphs',
      'Binary Search',
      'Sliding Window',
    ],
  },
};
