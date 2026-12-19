export type ProjectCategory =
  | "Systems"
  | "Blockchain / Cryptography"
  | "Data / ML / Analytics"
  | "Web Apps / Frontend"
  | "Practice / Experiments / Foundations";

export type ProofType =
  | "repo"
  | "demo"
  | "metric"
  | "case study"
  | "system note";

export type ProjectProof = {
  kind: ProofType;
  label: string;
  href?: string;
  value?: string;
  availability?: "unavailable";
};

export type ProjectSummary = {
  slug: string;
  title: string;
  category: ProjectCategory;
  label: string;
  repoName: string;
  problem: string;
  status: "shipped" | "pilot" | "in-progress" | "archived";
  stack: string[];
  proofs: ProjectProof[];
  featured: boolean;
  excerpt: string;
  outcome: string;
};

const githubBase = "https://github.com/Yesy01";

function repoProof(repoName: string): ProjectProof {
  return {
    kind: "repo",
    label: "GitHub repo",
    href: `${githubBase}/${repoName}`,
  };
}

export const projects: ProjectSummary[] = [
  {
    slug: "issueatlas",
    title: "IssueAtlas",
    category: "Systems",
    label: "Systems / Cloud / Product",
    repoName: "IssueAtlas-Public-Issue-Tracker--Cloud-deployment-SAAS",
    problem:
      "Public issue tracking deployed end-to-end across auth, mapping, storage, and infrastructure.",
    status: "shipped",
    featured: true,
    stack: ["TypeScript", "React", "Node.js", "PostgreSQL", "Docker", "Azure"],
    excerpt:
      "An end-to-end public issue tracker built for coursework, tying together product flow, deployment, CI/CD, storage, and backend structure in one full-stack system.",
    outcome:
      "Focus on deployment, structure, and making a full-stack system work across infrastructure and product layers.",
    proofs: [
      repoProof("IssueAtlas-Public-Issue-Tracker--Cloud-deployment-SAAS"),
    ],
  },
  {
    slug: "monarch",
    title: "Monarch",
    category: "Systems",
    label: "Systems / Desktop / Infrastructure",
    repoName: "Monarch-System-Resource-Manager--DesktopApp",
    problem:
      "Desktop resource monitoring for CPU, memory, disk, network, and process visibility.",
    status: "shipped",
    featured: true,
    stack: ["C++17", "Qt6", "CMake", "macOS"],
    excerpt:
      "A macOS-focused system resource manager built with C++17 and Qt6, centered on local observability, machine state, and practical monitoring workflows.",
    outcome:
      "Focus on system visibility, machine state, and practical monitoring through desktop systems tooling.",
    proofs: [repoProof("Monarch-System-Resource-Manager--DesktopApp")],
  },
  {
    slug: "blockchain",
    title: "Blockchain",
    category: "Blockchain / Cryptography",
    label: "Blockchain / Distributed Systems / Cryptography",
    repoName: "Blockchain",
    problem:
      "UTXO-based blockchain implementation with transaction validation, fork handling, and memory-bounded chain management.",
    status: "shipped",
    featured: true,
    stack: ["Java"],
    excerpt:
      "A blockchain implementation completed through blockchain coursework associated with Professor Arvind Narayanan, centered on distributed consensus, transactions, blocks, and updated chain state.",
    outcome:
      "Focus on distributed consensus, transaction and block processing, and the cryptographic systems foundations behind blockchain behavior.",
    proofs: [repoProof("Blockchain")],
  },
  {
    slug: "lumaa-spring-2025-swe",
    title: "Lumaa SWE",
    category: "Systems",
    label: "Systems / Full-stack / Auth",
    repoName: "lumaa-spring-2025-swe",
    problem:
      "Minimal full-stack task manager with authentication and PostgreSQL-backed CRUD.",
    status: "shipped",
    featured: false,
    stack: ["TypeScript", "React", "Node.js", "PostgreSQL"],
    excerpt:
      "Built around user registration, login, and maintainable task flows rather than visual excess.",
    outcome:
      "A clean full-stack systems exercise with auth, persistence, and CRUD structure.",
    proofs: [repoProof("lumaa-spring-2025-swe")],
  },
  {
    slug: "compliantnode",
    title: "CompliantNode",
    category: "Blockchain / Cryptography",
    label: "Blockchain / Consensus / Security",
    repoName: "compliantnode",
    problem:
      "Trust-graph consensus node that filters malicious followees and converges on shared transactions.",
    status: "shipped",
    featured: false,
    stack: ["Java"],
    excerpt:
      "Implements a compliant node for adversarial blockchain-style consensus simulation over a random trust graph.",
    outcome:
      "A sharper exercise in distributed agreement, adversarial behavior, and protocol reasoning.",
    proofs: [repoProof("compliantnode")],
  },
  {
    slug: "portfolio-dashboard",
    title: "Portfolio Dashboard",
    category: "Data / ML / Analytics",
    label: "Data / Analytics / Dashboard",
    repoName: "Portfolio-Dashboard",
    problem:
      "Backtest dashboard comparing a five-stock portfolio against Nifty 50 with rolling metrics and drawdown views.",
    status: "shipped",
    featured: false,
    stack: ["Python", "Streamlit", "yfinance"],
    excerpt:
      "Pulls market data, computes portfolio metrics, and visualizes performance instead of leaving the analysis in notebooks.",
    outcome:
      "A practical analytics build combining data retrieval, financial metrics, and dashboard presentation.",
    proofs: [repoProof("Portfolio-Dashboard")],
  },
  {
    slug: "life-expectancy-task",
    title: "Life Expectancy Task",
    category: "Data / ML / Analytics",
    label: "Data / ML / Regression",
    repoName: "life_expectancy_task",
    problem:
      "Regression workflow using WHO data, notebooks, and model-training scripts to estimate life expectancy.",
    status: "shipped",
    featured: false,
    stack: ["Python", "Jupyter", "Regression"],
    excerpt:
      "Combines exploratory analysis, preprocessing, model training, and prediction scripts in a more structured data workflow.",
    outcome: "A stronger end-to-end machine-learning exercise.",
    proofs: [repoProof("life_expectancy_task")],
  },
  {
    slug: "pixels-that-think",
    title: "Pixels That Think",
    category: "Web Apps / Frontend",
    label: "Education / Simulation / Workshop",
    repoName: "pixels-that-think",
    problem:
      "Workshop website and interactive cellular-automata materials built to teach computational thinking through Wolfram rules and Conway's Game of Life.",
    status: "shipped",
    featured: false,
    stack: ["JavaScript", "p5.js", "HTML", "CSS"],
    excerpt:
      "A teaching-focused workshop site that made emergence, pattern exploration, and first-time coding feel approachable for high school students.",
    outcome:
      "Turned a computational-thinking workshop into a live teaching artifact used across four weeks for 160 students, with an interactive site and guided simulation flow.",
    proofs: [
      {
        kind: "metric",
        label: "Workshop impact",
        value: "160 students / 4 weeks",
      },
      {
        kind: "demo",
        label: "Workshop site",
        href: "https://ist.makerspace.tools/",
        availability: "unavailable",
      },
      {
        kind: "case study",
        label: "Workshop write-up",
        href: "https://deeprajpandey.com/projects/cellular-automata-workshop.html",
      },
    ],
  },
];
