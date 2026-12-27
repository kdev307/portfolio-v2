export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface Principle {
  title: string;
  body: string;
  accent: "blue" | "green" | "orange";
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  status: "current" | "past";
  summary: string;
  highlights: string[];
  stack: string[];
}

export const profile = {
  name: "Dev Kumar",
  role: "Software Development Engineer",
  company: "Auriga IT",
  location: "Jaipur, India",
  email: "kr30.dev@gmail.com",
  // One entry per line in the hero.
  headline: ["Frontend Engineering,", "built to scale."],
  tagline: "Front-end focused, always exploring.",
  subhead: "Fast on the surface. Solid underneath. I build enterprise web platforms that users enjoy and teams can build on.",
  status: {
    label: "Currently Building",
    detail: "Production React-AEM Applications",
  },
  // Editable placeholder handles — drop in your real URLs.
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/kdev307",
      handle: "github.com/kdev307",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/kdev307",
      handle: "linkedin.com/in/kdev307",
    },
    {
      label: "CodePen",
      href: "https://codepen.io/kdev307",
      handle: "codepen.io/kdev307",
    },
    {
      label: "Medium",
      href: "https://kdev307.medium.com/",
      handle: "kdev307.medium.com",
    },
    // Competitive-coding profiles — hidden for now (not my focus). Uncomment to restore.
    // {
    //   label: "LeetCode",
    //   href: "https://leetcode.com/u/kdev307",
    //   handle: "leetcode.com/u/kdev307/",
    // },
    // {
    //   label: "GeeksForGeeks",
    //   href: "https://www.geeksforgeeks.org/profile/kdev307",
    //   handle: "geeksforgeeks.org/kdev307",
    // },
    // {
    //   label: "Hackerrank",
    //   href: "https://www.hackerrank.com/profile/kdev_307",
    //   handle: "hackerrank.com/profile/kdev_307",
    // },
    {
      label: "Email",
      href: "kr30.dev@gmail.com",
      handle: "kr30.dev@gmail.com",
    },
  ] as SocialLink[],



  // Résumé: Google Drive link is primary; the bundled PDF is the backup.
  // Set driveUrl to your Drive share link. Leave it "" to use the local PDF.
  resume: {
    driveUrl: "https://drive.google.com/file/d/19nutUTr_vxiIEiiBq32UeEDGQyQ_K86r/view?usp=sharing",
    fallback: "/DevKumar_Resume.pdf",
  },
} as const;

/**
 * Resolved résumé link — Drive if provided, otherwise the bundled PDF.
 * The local file is prefixed with Vite's BASE_URL so it resolves under a
 * subpath deploy (e.g. GitHub Pages /portfolio-v2/) as well as at root.
 */
export const resumeHref: string =
  profile.resume.driveUrl ||
  `${import.meta.env.BASE_URL}${profile.resume.fallback.replace(/^\//, "")}`;

export const principles: Principle[] = [
  {
    title: "Systems before syntax",
    body: "I find out why something behaves the way it does — the render path, the cache layer, the hydration boundary — before I touch it. That's how a production issue gets solved once instead of patched twice.",
    accent: "blue",
  },
  {
    title: "Maintainable beats clever",
    body: "I build components other engineers enjoy picking up: clear boundaries, predictable APIs, and changes that stay local. Good code should make the next person faster.",
    accent: "green",
  },
  {
    title: "Performance is a feature",
    body: "Speed is designed in, not sprinkled on. I look for the re-render that needn't happen and the code that needn't ship — the same instinct that helped cut a host build by 72%.",
    accent: "orange",
  },
  {
    title: "Built for everyone",
    body: "Accessibility belongs in the component, not in a later ticket. When WCAG principles are part of the shared building blocks, every page made from them starts from a better place.",
    accent: "blue",
  },
  {
    title: "Learn deeply, share generously",
    body: "From knowledge-transfer sessions to live workshops, I teach what I learn. It sharpens my own thinking and lifts the team around me.",
    accent: "green",
  },
];

export const experience: ExperienceEntry[] = [
  {
    company: "Auriga IT",
    role: "Software Development Engineer I",
    period: "2025 – Now",
    status: "current",
    summary:
      "I build React frontends for enterprise platforms, where quality has to hold across many packages, teams, and releases. My main engagement is ICICI Life Insurance: a micro-frontend platform backed by Adobe Experience Manager, where I work from first component to production fix.",
    highlights: [
      "Made the platform dramatically leaner: cut host build size by 72% by clearing out dead weight, moving shared logic into remotes, and bringing order to versions and variants.",
      "Deliver complete React journeys inside a micro-frontend architecture, connecting AEM-managed content and data to the interface and helping shape the logic and architecture behind it.",
      "Create the building blocks others build with — reusable HOCs, compound components, and UI components, with WCAG principles considered from the start.",
      "Keep interfaces responsive by profiling with React DevTools and removing the re-renders users should never have to pay for.",
      "Take on the production issues that cross boundaries: configuration-driven rendering, SSR and hydration, critical CSS, Dispatcher and Akamai caching, and logic that spans React and AEM.",
      "Help the platform speak more than one language through AEM internationalization workflows, alongside page layouts and cross-package development.",
      "Raise the bar around me through code reviews, technical discussions, and knowledge-transfer sessions on architecture, AEM, and team workflows.",
      "Beyond React: helped refresh Devtron's website in Framer, tightening responsive layouts, component variants, and design-system consistency against a demanding deadline.",
    ],
    stack: [
      "React",
      "JavaScript",
      "TypeScript",
      "AEM",
      "Micro Frontends",
      "SSR / Hydration",
      "Critical CSS",
      "Dispatcher",
      "Akamai",
      "WCAG / Accessibility",
      "React DevTools",
      "Internationalization",
      "Framer",
      "Bitbucket",
      "Jira",
    ],
  },
];

export interface Achievement {
  label: string;
  detail: string;
}

export const achievements: Achievement[] = [
  {
    label: "Two awards, one hackathon",
    detail:
      "Won both the Vibe Coding Award and the AWS Choice Award at the Auriga Hackathon's Agentic AI Day — proof that I can move from idea to working product when the clock is running.",
  },
  {
    label: "L&D Ninja",
    detail:
      "Recognised by Auriga IT for a consistent commitment to learning and growth. Curiosity is a habit I bring to every project, not a phase.",
  },
  {
    label: "Speaker & workshop organizer",
    detail:
      "Helped organize and lead a hands-on Framer workshop, presenting live demos and guiding participants through problems in real time.",
  },
  {
    label: "Elite Silver, three times over",
    detail:
      "Alongside my degree, earned NPTEL Elite Silver in Machine Learning for Engineering and Science Applications, Public Speaking, and The Science of Happiness and Wellbeing — technical depth, clear communication, and perspective.",
  },
  {
    label: "Computer engineering foundation",
    detail:
      "B.Tech in Computer Engineering from Poornima University, Jaipur (2021 – 2025), completed with a CGPA of 8.98 — and already working as an engineer before graduation.",
  },
  {
    label: "Multiplier on the team",
    detail:
      "I help teammates get up to speed on architecture, AEM, and development workflows, so knowledge spreads instead of sitting with one person.",
  },
];
