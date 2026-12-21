import { projects, type ProjectProof, type ProjectSummary } from "./projects.ts";

export const workCategories = [
  { id: "software", label: "Software and engineering" },
  { id: "business", label: "Entrepreneurship and business" },
  { id: "teaching", label: "Teaching and education" },
  { id: "leadership", label: "Leadership and community initiatives" },
] as const;

type WorkCategory = (typeof workCategories)[number]["id"];

export type CaseStudy = {
  title: string;
  sections: readonly { label: string; text: string }[];
};

export type WorkEntry = {
  slug: string;
  title: string;
  category: WorkCategory;
  status?: ProjectSummary["status"];
  context?: string;
  excerpt: string;
  contribution?: string;
  caseStudy?: CaseStudy;
  proofs?: readonly ProjectProof[];
  experienceHref?: string;
  cvReference?: boolean;
  visibility: "public" | "draft";
};

const projectContexts: Partial<Record<string, Pick<WorkEntry, "context" | "contribution" | "caseStudy">>> = {
  issueatlas: { context: "Collaborative project" },
  "lumaa-spring-2025-swe": { context: "Full-stack project · Shared repository contributions" },
  "portfolio-dashboard": { context: "Independent analytics project" },
  "scrooge-coin": { context: "Coursework exercise" },
  "pixels-that-think": {
    context: "2025 edition · Workshop collaboration",
    contribution: "I co-designed and taught the 2025 workshop with Deepraj Pandey. I led the conceptual explanations and helped students debug their simulations.",
    caseStudy: {
      title: "How we taught cellular automata",
      sections: [
        { label: "Starting point", text: "Many of the high school students were new to coding. We started by acting out the rules together before opening a code editor." },
        { label: "Approach", text: "We moved from one-dimensional rules to Conway’s Game of Life, then helped students turn grid updates into working code." },
        { label: "Outcome", text: "160 participants across four weeks. Each student left with a working simulation, having been introduced to computational thinking, critical thinking and problem-solving through code." },
      ],
    },
  },
};

const projectEntries: WorkEntry[] = projects.map((project) => ({
  slug: project.slug,
  title: project.title,
  category: project.slug === "pixels-that-think" ? "teaching" : "software",
  status: project.status,
  excerpt: project.problem,
  proofs: project.proofs,
  context: project.category === "Practice / Experiments / Foundations" ? "Practice or experiment" : undefined,
  ...projectContexts[project.slug],
  visibility: "public",
}));

const portfolioEntries: WorkEntry[] = [
  {
    slug: "interactive-prototyping", title: "Interactive prototyping", category: "software",
    status: "completed", context: "Engineering internship", visibility: "public",
    excerpt: "I built an immersive projection dome and contributed to interactive prototypes using Processing and web technologies.",
  },
  {
    slug: "university-teaching-assistant", title: "University teaching assistantships", category: "teaching",
    context: "Academic roles", visibility: "public",
    excerpt: "I supported Computer Organisation and Systems and Cryptography through office hours, problem-set guidance and course coordination.",
  },
  {
    slug: "pixels-that-think-2026", title: "Pixels That Think · 2026 edition", category: "teaching",
    status: "completed", context: "2026 edition · Workshop leadership", visibility: "public",
    excerpt: "A new edition of the Ashoka Young Scholars Programme workshop on complexity and Conway’s Game of Life.",
    contribution: "I reimagined and led the 2026 edition. The Ashoka Makerspace repository documents the workshop materials and accompanying microsite.",
    proofs: [{
      kind: "repo",
      label: "2026 workshop repository",
      href: "https://github.com/Makerspace-Ashoka/Simple-Rules_Strange-Worlds-IST_YSP_-26",
    }],
  },
  {
    slug: "property-business-development", title: "Business development at Rydal Mews", category: "business",
    status: "completed", context: "Professional role", visibility: "public",
    excerpt: "Business development and property management in Lagos. Straight out of high school, I supported partnerships and proposals, produced property content, and worked on property sales and rentals.",
    experienceHref: "/about/#experience",
  },
  {
    slug: "redbrick-hacks-iii", title: "RedBrick Hacks III", category: "leadership",
    status: "completed", context: "Team initiative", visibility: "public",
    excerpt: "A national hackathon at Ashoka University.",
    contribution: "As lead operations manager, I coordinated finalist selection, volunteers, campus logistics and participant onboarding.",
    cvReference: true,
  },
];

export const publicWork = [...projectEntries, ...portfolioEntries].filter(({ visibility }) => visibility === "public");

const spotlightSlugs = [
  "issueatlas",
  "monarch",
  "blockchain",
  "lumaa-spring-2025-swe",
  "portfolio-dashboard",
];

export const workSections = workCategories.map((category) => {
  const entries = publicWork.filter((work) => work.category === category.id);
  return {
    ...category,
    featured: category.id === "software"
      ? spotlightSlugs.flatMap((slug) => entries.filter((entry) => entry.slug === slug))
      : entries,
    archive: category.id === "software"
      ? projectEntries.filter(({ category, slug }) => category === "software" && !spotlightSlugs.includes(slug))
      : [],
    professional: category.id === "software"
      ? portfolioEntries.filter(({ category, visibility }) => category === "software" && visibility === "public")
      : [],
  };
});
