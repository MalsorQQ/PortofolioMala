export type NavItem = {
  label: string;
  href: `#${string}`;
};

export type SocialLink = {
  label: "GitHub" | "LinkedIn" | "Email";
  href: string;
  value: string;
};

export type Project = {
  title: string;
  summary: string;
  status: "Featured" | "In Progress" | "Case Study";
  liveDemo: string;
  github: string;
  stack: string[];
  highlight: string;
  accent: string;
  accentSecondary: string;
  previewLabel: string;
  previewPoints: string[];
};

export type CaseStudy = {
  title: string;
  role: string;
  timeline: string;
  challenge: string;
  process: string;
  solution: string;
  result: string;
  impact: { label: string; value: string }[];
  stack: string[];
  demo: string;
  readMore: string;
  accent: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  items: { name: string; level: number }[];
};

export const portfolioData = {
  nav: [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#projects" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ] satisfies NavItem[],
  profile: {
    name: "Malsor Qelaj",
    initials: "MQ",
    role: "Frontend Developer & UI Engineer",
    headline:
      "Building responsive, high-performance interfaces with strong UX focus.",
    introduction:
      "I design and ship frontend experiences that feel refined, fast, and product-minded from the first scroll to the final conversion moment.",
    bio: "Frontend developer specializing in modern React and Next.js applications, UI systems, and polished user experiences. I enjoy turning complex product ideas into clean, scalable interfaces that look premium and perform reliably.",
    focus:
      "Currently focused on high-trust portfolio experiences, SaaS-style UI systems, motion discipline, and recruiter-facing case study storytelling.",
    location: "Based in Europe, available worldwide",
    availability: "Available for selective freelance and product collaborations",
    stats: [
      { label: "Projects Shaped", value: "12+" },
      { label: "Frontend Focus", value: "4+ yrs" },
      { label: "GitHub Repos", value: "40+" }
    ],
    trustPoints: [
      "Responsive UI",
      "Production-ready frontend",
      "Clean architecture"
    ],
    badges: ["React", "TypeScript", "Next.js", "UI Systems"],
    valuePill: "Design-aware engineering for teams that care about product polish."
  },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/malsorqelaj",
      value: "@malsorqelaj"
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/malsorqelaj",
      value: "linkedin.com/in/malsorqelaj"
    },
    {
      label: "Email",
      href: "mailto:hello@malsorqelaj.dev",
      value: "hello@malsorqelaj.dev"
    }
  ] satisfies SocialLink[],
  projects: [
    {
      title: "E-Commerce Platform",
      summary:
        "A premium storefront with faster product discovery, conversion-aware merchandising, and a cleaner mobile checkout journey.",
      status: "Featured",
      liveDemo: "https://example.com/ecommerce-platform",
      github: "https://github.com/malsorqelaj/ecommerce-platform",
      stack: ["Next.js", "TypeScript", "Stripe", "Sanity"],
      highlight: "Reduced load time by 38%",
      accent: "#5bb5ff",
      accentSecondary: "#8c72ff",
      previewLabel: "Conversion-first retail UI",
      previewPoints: ["Smart filters", "Instant cart", "A/B-ready components"]
    },
    {
      title: "Task Management App",
      summary:
        "A focused productivity workspace with thoughtful information density, keyboard-friendly flows, and collaborative team dashboards.",
      status: "Case Study",
      liveDemo: "https://example.com/task-management-app",
      github: "https://github.com/malsorqelaj/task-management-app",
      stack: ["React", "TypeScript", "Framer Motion", "REST API"],
      highlight: "Improved task completion by 24%",
      accent: "#44d6ff",
      accentSecondary: "#6383ff",
      previewLabel: "Efficient project coordination",
      previewPoints: ["Board + list views", "Activity feed", "Deadline insights"]
    },
    {
      title: "Portfolio CMS Dashboard",
      summary:
        "A content dashboard for managing pages, metrics, and portfolio storytelling with a modular component-driven workflow.",
      status: "In Progress",
      liveDemo: "https://example.com/portfolio-cms-dashboard",
      github: "https://github.com/malsorqelaj/portfolio-cms-dashboard",
      stack: ["Next.js", "PostgreSQL", "Prisma", "Design Tokens"],
      highlight: "Increased conversion rate by 17%",
      accent: "#7cb4ff",
      accentSecondary: "#7c5cff",
      previewLabel: "Content-led admin interface",
      previewPoints: ["Role-safe editing", "Analytics overview", "Reusable content blocks"]
    }
  ] satisfies Project[],
  caseStudies: [
    {
      title: "E-Commerce Platform",
      role: "Lead Frontend Engineer",
      timeline: "8-week delivery",
      challenge:
        "The existing storefront felt fragmented on mobile, with slow product discovery and a checkout experience that introduced friction too early.",
      process:
        "Mapped the full purchase journey, introduced clearer hierarchy for category browsing, and rebuilt shared UI patterns into a reusable token-driven system.",
      solution:
        "Delivered a modular Next.js storefront with component-level performance tuning, cleaner cart interactions, and a checkout flow designed for confidence on smaller screens.",
      result:
        "The final experience felt faster, sharper, and more trustworthy while making future merchandising changes easier for the product team.",
      impact: [
        { label: "Faster load time", value: "38%" },
        { label: "Conversion uplift", value: "17%" },
        { label: "Reusable modules", value: "26" }
      ],
      stack: ["Next.js", "TypeScript", "Stripe", "Sanity", "Vercel"],
      demo: "https://example.com/ecommerce-platform",
      readMore: "#contact",
      accent: "#5bb5ff"
    },
    {
      title: "Task Management App",
      role: "Frontend Developer",
      timeline: "6-week product sprint",
      challenge:
        "Users struggled to complete tasks efficiently because priorities, due dates, and status changes were spread across multiple disconnected views.",
      process:
        "Audited recurring friction points, simplified the information model, and designed a consistent action language across cards, panels, and progress states.",
      solution:
        "Built a responsive React interface with smooth view switching, clearer ownership signals, and motion that reinforced state changes without adding noise.",
      result:
        "Teams could move through planning and execution faster, with less interface fatigue and a stronger sense of flow across devices.",
      impact: [
        { label: "Task completion", value: "24%" },
        { label: "Faster navigation", value: "31%" },
        { label: "Support tickets down", value: "18%" }
      ],
      stack: ["React", "TypeScript", "Framer Motion", "Node API"],
      demo: "https://example.com/task-management-app",
      readMore: "#contact",
      accent: "#44d6ff"
    },
    {
      title: "Portfolio CMS Dashboard",
      role: "UI Engineer",
      timeline: "Ongoing product build",
      challenge:
        "Content managers needed a flexible editorial system without the overhead of a heavyweight admin experience or brittle page-building workflows.",
      process:
        "Defined key content primitives, tightened component boundaries, and introduced interface patterns that could support storytelling and operations in the same surface.",
      solution:
        "Designed and implemented a cleaner dashboard with modular content blocks, lightweight analytics, and future-ready architecture notes embedded into the UI flow.",
      result:
        "The product now has a sharper editorial backbone, faster publishing rhythms, and a clearer path to scale with minimal UI debt.",
      impact: [
        { label: "Publishing speed", value: "2x" },
        { label: "Authoring clarity", value: "29%" },
        { label: "UI consistency", value: "35%" }
      ],
      stack: ["Next.js", "Prisma", "PostgreSQL", "Design Tokens"],
      demo: "https://example.com/portfolio-cms-dashboard",
      readMore: "#contact",
      accent: "#7c72ff"
    }
  ] satisfies CaseStudy[],
  about: {
    bullets: [
      "Pixel-precise implementation that respects visual hierarchy and detail.",
      "Responsive systems that feel intentional on mobile, tablet, and desktop.",
      "Accessibility-aware interactions with clean semantics and contrast discipline.",
      "Fast collaboration with product, design, and engineering teams."
    ],
    timeline: [
      "Frontend Developer",
      "UI-focused Engineer",
      "Freelance / Product work"
    ],
    principles: [
      "I care about the final 10% polish that makes interfaces feel shipped, not staged.",
      "I build reusable systems so speed and consistency improve together.",
      "I keep UX clarity, performance, and readability aligned from day one."
    ]
  },
  skills: [
    {
      title: "Frontend",
      description: "Modern interface foundations built for clarity, speed, and durability.",
      items: [
        { name: "HTML", level: 95 },
        { name: "CSS / SCSS", level: 92 },
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 88 }
      ]
    },
    {
      title: "Frameworks",
      description: "Application architecture and product-focused UI composition.",
      items: [
        { name: "React", level: 94 },
        { name: "Next.js", level: 90 },
        { name: "Framer Motion", level: 82 },
        { name: "REST APIs", level: 80 }
      ]
    },
    {
      title: "Styling",
      description: "Design systems, tokens, and interfaces that feel deliberate at every breakpoint.",
      items: [
        { name: "Design Systems", level: 89 },
        { name: "Tailwind", level: 84 },
        { name: "CSS Architecture", level: 87 },
        { name: "Figma Handoff", level: 85 }
      ]
    },
    {
      title: "Tooling",
      description: "Collaborative delivery with practical workflows and maintainable code quality.",
      items: [
        { name: "Git / GitHub", level: 90 },
        { name: "Vercel", level: 82 },
        { name: "Testing Mindset", level: 76 },
        { name: "Performance Audits", level: 80 }
      ]
    },
    {
      title: "Backend Basics",
      description: "Enough backend fluency to support smoother frontend product delivery.",
      items: [
        { name: "Node.js", level: 74 },
        { name: "Prisma", level: 68 },
        { name: "PostgreSQL", level: 66 },
        { name: "Auth Flows", level: 72 }
      ]
    }
  ] satisfies SkillGroup[],
  developerPanel: {
    username: "malsor-qelaj",
    tagline: "Readable code, deliberate UI systems, and frontend architecture that scales without losing polish.",
    pinned: [
      {
        name: "ecommerce-platform",
        summary: "Conversion-focused storefront architecture with token-driven components.",
        stars: "128",
        tech: "Next.js · TypeScript"
      },
      {
        name: "task-management-app",
        summary: "Productivity workspace with smart hierarchy and calm motion.",
        stars: "94",
        tech: "React · Motion"
      },
      {
        name: "portfolio-cms",
        summary: "Editorial dashboard with modular content blocks and analytics cues.",
        stars: "71",
        tech: "Next.js · Prisma"
      }
    ],
    notes: [
      "Component boundaries stay intentional so UI changes do not ripple unpredictably.",
      "Token-driven styling keeps the visual system consistent and easier to scale.",
      "Animations are treated as affordances, not decoration, and respect reduced motion."
    ],
    current: [
      "Refining portfolio storytelling around measurable product outcomes.",
      "Building cleaner admin experiences for content-heavy products.",
      "Exploring interface patterns that balance motion, clarity, and speed."
    ]
  },
  credibility: {
    stats: [
      { label: "Interfaces shipped", value: "12+" },
      { label: "Frontend years", value: "4+" },
      { label: "Repositories", value: "40+" },
      { label: "Response time", value: "< 24h" }
    ],
    badges: [
      "Pixel-perfect execution",
      "Responsive systems",
      "Accessibility-aware",
      "Design-to-code fluency",
      "Product collaboration"
    ]
  },
  contact: {
    projectTypes: [
      "Portfolio Website",
      "SaaS Product UI",
      "Landing Page",
      "Dashboard",
      "Design System",
      "Other"
    ]
  }
} as const;

export const contributionLevels = Array.from({ length: 9 }, (_, row) =>
  Array.from({ length: 18 }, (_, column) => {
    const wave = Math.sin((column + 1) * 0.65 + row * 0.45);
    const drift = Math.cos((row + 1) * 0.8 - column * 0.3);
    return Math.max(0, Math.min(4, Math.round(((wave + drift + 2) / 4) * 4)));
  })
);
