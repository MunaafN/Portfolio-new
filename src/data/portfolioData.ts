export interface PolaroidPhoto {
  id: string;
  src: string;
  caption: string;
  rotation: number;
}

export interface ProjectDossier {
  id: string;
  caseCode: string;
  stampLabel: string;
  stampTone: 'red' | 'black';
  title: string;
  subtitle: string;
  category: 'Full-Stack & AI' | 'Productivity Web' | 'AI Research';
  timeframe: string;
  thumbnail: string;
  summary: string;
  highlights: string[];
  architectureNotes: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  clearanceCode: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  grade: string;
}

export interface SkillCategory {
  category: string;
  code: string;
  items: string[];
}

export interface PortfolioData {
  caseFile: {
    header: string;
    refId: string;
    tabLabel: string;
    stamps: {
      topRight: string;
      midRight: string;
      bottomRight: string;
    };
  };
  profile: {
    name: string;
    shortName: string;
    role: string;
    location: string;
    educationSummary: string;
    availability: string;
    phone: string;
    email: string;
    portraitSrc: string;
    bioParagraphs: string[];
    polaroids: PolaroidPhoto[];
  };
  socials: {
    github: string;
    linkedin: string;
    email: string;
    resumePdf?: string;
    extraLinks: { label: string; url: string }[];
  };
  projects: ProjectDossier[];
  experience: ExperienceItem[];
  education: EducationItem[];
  coursework: {
    group: string;
    subjects: string[];
  }[];
  skills: SkillCategory[];
}

export const portfolioData: PortfolioData = {
  caseFile: {
    header: 'PORTFOLIO / CASE FILE No. 2026',
    refId: 'CR-920',
    tabLabel: 'Office File',
    stamps: {
      topRight: 'CONFIDENTIAL',
      midRight: 'CONFIDENTIAL',
      bottomRight: 'REDACTED',
    },
  },
  profile: {
    name: 'Munaaf Nadeem Qazi',
    shortName: 'Munaaf N. Qazi',
    role: 'CSE Undergraduate • Full-Stack & AI Developer',
    location: 'Aligarh, Uttar Pradesh, India',
    educationSummary: 'B.Tech CSE, Integral University (2023–2027) • 8.1 CGPA',
    availability: 'Open to Internships & Full-Stack / AI Roles',
    phone: '+91-9389279513',
    email: 'munaafnadeem@gmail.com',
    portraitSrc: '/assets/profile.jpg',
    bioParagraphs: [
      'Computer Science and Engineering undergraduate graduating in 2027 with hands-on experience in full-stack web development, artificial intelligence, and neural collaborative filtering.',
      'Proficient in Python, Java, JavaScript, SQL, React.js, Next.js, Node.js, Express.js, and MongoDB — focused on building and deploying AI-powered web applications grounded in data structures, algorithms, and clean OOP design.',
    ],
    polaroids: [
      {
        id: 'pol-1',
        src: '/assets/polaroid-1.jpg',
        caption: 'Late-night builds & terminal logs',
        rotation: -4,
      },
      {
        id: 'pol-2',
        src: '/assets/polaroid-2.jpg',
        caption: 'AMU research sprint • 2025',
        rotation: 3,
      },
      {
        id: 'pol-3',
        src: '/assets/polaroid-3.jpg',
        caption: 'Campus & coffee notes',
        rotation: -2,
      },
    ],
  },
  socials: {
    github: 'https://github.com/MunaafN',
    linkedin: 'https://linkedin.com/in/munaaf-nadeem-qazi',
    email: 'munaafnadeem@gmail.com',
    resumePdf: '/assets/Munaaf_Nadeem_Qazi_Resume.pdf',
    extraLinks: [],
  },
  projects: [
    {
      id: 'mindease',
      caseCode: 'CASE 01',
      stampLabel: 'CONFIDENTIAL',
      stampTone: 'red',
      title: 'MindEase',
      subtitle: 'AI-Powered Mental Health Platform',
      category: 'Full-Stack & AI',
      timeframe: 'MERN + Hugging Face',
      thumbnail: '/assets/projects/mindease.png',
      summary:
        'An AI-powered mental health web application built on the MERN stack to assist users with stress, depression, and anxiety management through guided support tools.',
      highlights: [
        'Developed an AI-powered mental health web application using the MERN stack to assist users with stress, depression, and anxiety management.',
        'Implemented AI chatbot integration using the HuggingFace API alongside mood tracking, self-help exercises, and a therapist directory.',
        'Created secure user authentication and a responsive UI design using React and Tailwind CSS with optimized performance.',
      ],
      architectureNotes: [
        'Frontend: React.js + Tailwind CSS responsive component hierarchy',
        'Backend: Node.js + Express.js REST APIs with MongoDB persistence',
        'AI Layer: Hugging Face Inference API for conversational mental health support',
      ],
      techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Hugging Face'],
      githubUrl: 'https://github.com/MunaafN',
      liveUrl: '',
    },
    {
      id: 'locked-in',
      caseCode: 'CASE 02',
      stampLabel: 'LIVE',
      stampTone: 'black',
      title: 'Locked-In',
      subtitle: 'Productivity & Focus Web App',
      category: 'Productivity Web',
      timeframe: 'Next.js + Vercel',
      thumbnail: '/assets/projects/locked-in.png',
      summary:
        'A deployed productivity management web application engineered with Next.js and React.js for structured task execution, daily goals, and streak tracking.',
      highlights: [
        'Developed and deployed a productivity management application using Next.js and React.js on Vercel.',
        'Implemented task management, daily goal tracking, productivity streaks, and progress visualization.',
        'Developed reusable UI components and responsive layouts for cross-device compatibility.',
        'Implemented application routing and modular frontend architecture to improve maintainability.',
      ],
      architectureNotes: [
        'App Routing: Modular Next.js / React.js route structure',
        'UI System: Reusable Tailwind CSS components across desktop & mobile viewports',
        'State & Metrics: Daily goal tracking, streak counters, and visual progress indicators',
      ],
      techStack: ['Next.js', 'React.js', 'Tailwind CSS', 'Vercel'],
      githubUrl: 'https://github.com/MunaafN',
      liveUrl: '',
    },
    {
      id: 'ncf-recommender',
      caseCode: 'CASE 03',
      stampLabel: 'RESEARCH',
      stampTone: 'red',
      title: 'Neural Collaborative Filtering',
      subtitle: 'AMU Recommender Systems Lab',
      category: 'AI Research',
      timeframe: 'May 2025 – Jul 2025',
      thumbnail: '/assets/projects/ncf-research.png',
      summary:
        'Research implementation and benchmarking of neural recommendation architectures (GMF, MLP, NeuMF) conducted during AI Research Internship at ZHCET, AMU.',
      highlights: [
        'Implemented Neural Collaborative Filtering architectures, including GMF, MLP, and NeuMF, for personalized recommendation systems.',
        'Conducted experiments on MovieLens and Pinterest datasets using negative sampling and neural network training techniques.',
        'Evaluated recommendation performance using Hit Ratio (HR@10) and Normalized Discounted Cumulative Gain (NDCG@10).',
        'Compared neural recommendation architectures with traditional collaborative filtering baselines.',
      ],
      architectureNotes: [
        'Models: Generalized Matrix Factorization (GMF), Multi-Layer Perceptron (MLP), and NeuMF fusion',
        'Datasets: MovieLens & Pinterest implicit-feedback benchmarks with negative sampling',
        'Evaluation: Top-K ranking metrics HR@10 and NDCG@10 vs. classical baselines',
      ],
      techStack: ['Python', 'Deep Learning', 'Neural Networks', 'GMF / MLP / NeuMF', 'HR@10 & NDCG@10'],
      githubUrl: 'https://github.com/MunaafN',
    },
  ],
  experience: [
    {
      id: 'amu-intern',
      clearanceCode: 'LOG-01 • VERIFIED',
      organization: 'Zakir Hussain College of Engineering Technology, AMU',
      role: 'AI Research Intern - Recommender Systems',
      period: '26 May 2025 – 1 July 2025',
      location: 'Aligarh, Uttar Pradesh',
      highlights: [
        'Implemented Neural Collaborative Filtering architectures, including GMF, MLP, and NeuMF, for personalized recommendation systems.',
        'Conducted experiments on MovieLens and Pinterest datasets using negative sampling and neural network training techniques.',
        'Evaluated recommendation performance using Hit Ratio (HR@10) and Normalized Discounted Cumulative Gain (NDCG@10).',
        'Compared neural recommendation architectures with traditional collaborative filtering baselines.',
      ],
      tags: ['Python', 'GMF', 'MLP', 'NeuMF', 'MovieLens', 'Pinterest', 'HR@10', 'NDCG@10'],
    },
  ],
  education: [
    {
      institution: 'Integral University, Lucknow',
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      period: 'Jul. 2023 – Jul. 2027',
      location: 'Lucknow, Uttar Pradesh',
      grade: '8.1 CGPA (till 6th Semester)',
    },
  ],
  coursework: [
    {
      group: 'Core Subjects',
      subjects: [
        'Data Structures & Algorithms',
        'Operating Systems',
        'Database Management System (DBMS)',
        'Network Security',
      ],
    },
    {
      group: 'Programming & Development',
      subjects: ['Object-Oriented Programming Concepts', 'Web Development'],
    },
    {
      group: 'Emerging Technologies',
      subjects: ['Artificial Intelligence', 'Machine Learning Fundamentals'],
    },
  ],
  skills: [
    {
      category: 'Languages',
      code: 'LANG-01',
      items: ['Python', 'C/C++', 'Java', 'JavaScript', 'SQL'],
    },
    {
      category: 'Frontend',
      code: 'FE-02',
      items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      category: 'Backend & DB',
      code: 'BE-03',
      items: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
    },
    {
      category: 'AI / ML',
      code: 'AI-04',
      items: [
        'Machine Learning',
        'Deep Learning',
        'Neural Networks',
        'Neural Collaborative Filtering',
        'Model Evaluation',
      ],
    },
    {
      category: 'Developer Tools',
      code: 'DEV-05',
      items: ['Git', 'GitHub', 'VS Code', 'Vercel'],
    },
  ],
};
