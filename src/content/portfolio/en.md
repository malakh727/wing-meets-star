---
title: "Portfolio"
description: "Software Engineer · Angular · TypeScript · Full Stack"
summary: >-
  Software Engineer with around 4 years of professional experience building web applications,
  primarily with Angular and TypeScript, alongside full-stack development and backend experience.
  I enjoy understanding a system as a whole — from the interface and application architecture to
  APIs, data, testing, performance, and deployment. My interests have gradually expanded beyond
  everyday software development into security, intelligent systems, computer engineering, and
  research.

experience:
  - role: "Software Engineer"
    company: "Beno Technologies"
    location: "UAE, Dubai — Remote"
    period: "Sep 2022 – Present"
    bullets:
      - "Developed and maintained production-level web applications using Angular and Astro"
      - "Led technical SEO improvements (meta tags, structured data, keyword optimisation), contributing to ranking targeted pages within top search results"
      - "Built and optimised pages, improving performance and load efficiency by ~10–20%"
      - "Worked with CMS platforms (Strapi, Frontmatter) for dynamic content management"
      - "Used Google Search Console and GA4 to analyse performance and guide improvements"
      - "Collaborated with backend, design, and SEO teams to deliver features efficiently"
      - "Contributed to testing using Karma, Spectator, Cypress, and Playwright"
      - "Worked within a monorepo setup and managed repositories using Bitbucket and Git submodules"
      - "Leveraged AI tools to enhance debugging and development workflows"

projects:
  - name: "SEO Dashboard"
    type: "Full-Stack"
    stack: ["Angular", "TypeScript", "Hono", "Cloudflare Workers", "D1 (SQLite)", "Technical SEO"]
    description: >-
      A web-based SEO analysis tool for evaluating pages, metadata, Open Graph data, canonical
      URLs, accessibility signals, and other technical SEO factors. Extracts key on-page elements
      from any URL and scores them 0–100, with analysis history, domain trend charts, score delta
      tracking, shareable reports, and JSON export. The API runs on Cloudflare Workers with D1 and
      fetches pages through an SSRF guard.
    repo: "https://github.com/malakh727/seo-dashboard"
    liveUrl: "https://seo-dashboard.malak-hasan727.workers.dev/"
  - name: "AI Code Security Study"
    type: "Research"
    stack: ["AI", "Security", "Research", "JavaScript"]
    description: >-
      A research project investigating vulnerabilities in AI-generated web code through an
      expanded test-case dataset and security analysis.
    repo: "https://github.com/malakh727/ai-code-security-study"
    liveUrl: null
  - name: "Reading Tracker"
    type: "Frontend"
    stack: ["React", "Next.js", "TypeScript", "Zustand", "Tailwind"]
    description: >-
      A personal reading application exploring modern React development, application state,
      and user experience. Supports personal shelves (Want to Read / Reading / Finished), star
      ratings, progress tracking (pages, words, hours), and book lookup via the Open Library API.
      Fully client-side with localStorage persistence.
    repo: "https://github.com/malakh727/reading-tracker"
    liveUrl: "https://reading-tracker-6gf.pages.dev/"
  - name: "Jobbr"
    type: "Frontend"
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Zustand", "i18next", "Cloudflare Pages"]
    description: >-
      A bilingual (English/Arabic) remote job board with a fully mirrored RTL layout and light and
      dark themes. Searches live listings from the Himalayas jobs API through a small Cloudflare
      Pages Function proxy, with bookmarks, a validated apply-with-CV form (React Hook Form + Zod),
      and an applications tracker. Applying is a demo: nothing is sent to employers.
    repo: "https://github.com/malakh727/jobber"
    liveUrl: "https://jobber-d35.pages.dev/"
  - name: "Wing Meets Star"
    type: "Personal Project"
    stack: ["Astro", "Web"]
    description: >-
      My personal digital space — combining software, writing, curiosity, and the things I keep
      returning to.
    repo: "https://github.com/malakh727/wing-meets-star"
    liveUrl: "https://wing-meets-star.pages.dev/"
  - name: "In-One-Touch"
    type: "Full-Stack"
    stack: ["React", "Node.js", "PostgreSQL", "Docker", "Express.js"]
    description: >-
      A full-stack IoT dashboard with a React frontend and a Node.js/Express REST API backed by
      PostgreSQL via Prisma ORM. Containerised with Docker and deployed to Railway. Includes CORS
      configuration, input validation, and healthcheck endpoints.
    repo: "https://github.com/malakh727/in-one-touch"
    liveUrl: null
  - name: "TaskFlow"
    type: "Full-Stack"
    stack: ["Angular", "ASP.NET Core", "TypeScript", "Entity Framework"]
    description: >-
      A full-stack CRUD task manager with an Angular 17 standalone frontend and an ASP.NET Core 8
      Web API. Implements RESTful controllers, DTOs, CORS configuration, and persistent storage
      with Entity Framework Core and SQLite.
    repo: "https://github.com/malakh727/.net-task-flow"
    liveUrl: null
  - name: "Traffic Sign CNN"
    type: "Machine Learning"
    stack: ["Python", "NumPy", "JavaScript", "Neural Networks"]
    description: >-
      A convolutional neural network written from scratch in NumPy, with no ML framework, that
      recognises 10 traffic signs drawn on a 19 × 19 grid, with 93% accuracy on the course test
      set. The same model also runs in the browser: draw a sign and see it classified. A parity
      test confirms the JavaScript port gives the same answers as Python. Built for a university
      AI and machine learning course.
    repo: "https://github.com/malakh727/cnn-predict-sign-direction"
    liveUrl: "https://cnn-sign-demo.pages.dev/"
  - name: "Kepler Exoplanet Detection"
    type: "Data Science"
    stack: ["Python", "scikit-learn", "pandas", "imbalanced-learn", "Jupyter"]
    description: >-
      A classical machine learning pipeline that flags exoplanet-hosting stars from NASA Kepler
      light curves: outlier handling, statistical and FFT features, PCA, SMOTE for a 136:1 class
      imbalance, and an RBF-kernel SVM tuned for recall. It finds all 5 planets in the test set,
      at the cost of many false alarms. Built for a Big Data Analytics course.
    repo: "https://github.com/malakh727/kepler-exoplanet-detection"
    liveUrl: "https://nbviewer.org/github/malakh727/kepler-exoplanet-detection/blob/main/exoplanet_assignment.ipynb"
    liveLabel: "View Notebook"

research:
  - title: "Is AI-Generated Web Code Vulnerability-Free?"
    venue: "Conference Paper · 2026"
    description: >-
      Research investigating the security vulnerabilities that can emerge in AI-generated web
      code and evaluating AI-generated implementations through systematic security analysis.
    links:
      - label: "View the paper on IEEE Xplore ↗"
        href: "https://ieeexplore.ieee.org/document/11657834"
  - title: "Molecular Physics"
    venue: "Journal Publication · 2025"
    description: >-
      Co-authored research investigating molecular isotopic effects in CO₂, published in
      Molecular Physics.
    links:
      - label: "Read the paper ↗"
        href: "https://doi.org/10.1080/00268976.2025.2550568"

skillGroups:
  - label: "Web & Application Development"
    skills:
      [
        "Angular",
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "Astro",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "DaisyUI",
      ]
  - label: "Backend & Data"
    skills:
      [
        "Node.js",
        "Express.js",
        "ASP.NET Core",
        "PostgreSQL",
        "Strapi",
        "Frontmatter CMS",
        "Deno",
      ]
  - label: "Testing & Quality"
    skills: ["Cypress", "Playwright", "Karma", "Spectator"]
  - label: "SEO, Performance & Analytics"
    skills: ["Technical SEO", "Google Search Console", "GA4"]
  - label: "Infrastructure & Tools"
    skills: ["Git", "Docker", "Monorepo", "Linux", "AWS", "Vercel", "Figma"]
  - label: "Concepts"
    skills:
      ["Data Structures & Algorithms", "Performance Optimisation", "REST APIs"]
  - label: "Basic Programming"
    skills: ["Python", "C++"]
  - label: "Cloud"
    skills: ["AWS Amplify", "Route 53"]

education:
  - degree: "MSc in Smart and Secure Computer Engineering Systems"
    school: "The Hashemite University"
    period: "2025 – present"
    note: "Expanding my background across computer engineering, cybersecurity, intelligent systems, and research methodology"
  - degree: "BSc in Computer Engineering"
    school: "Al-Balqa Applied University — FET"
    period: "2018 – 2023"
    note: "Cumulative GPA: 3.71 / 4.00"

activities:
  - text: "Led frontend learning sessions (HTML, CSS, JavaScript) and contributed to technical content initiatives at IEEE BAU CS"
  - text: "Mentored an intern on a translation-related project at Beno, providing guidance and reviewing deliverables"

contact:
  - label: "GitHub"
    href: "https://github.com/malakh727"
    icon: "↗"
  - label: "LinkedIn"
    href: "https://www.linkedin.com/in/malak-hasan-2000/"
    icon: "↗"
  - label: "ORCID"
    href: "https://orcid.org/0009-0006-1038-8004"
    icon: "↗"
  - label: "Facebook"
    href: "https://www.facebook.com/malak.hasan.464"
    icon: "↗"
  - label: "Instagram"
    href: "https://www.instagram.com/Malak.hasan7.2"
    icon: "↗"
  - label: "malak.hasan727@gmail.com"
    href: "mailto:malak.hasan727@gmail.com"
    icon: "✉"
---
