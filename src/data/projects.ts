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
    slug: "scrooge-coin",
    title: "Scrooge Coin",
    category: "Blockchain / Cryptography",
    label: "Blockchain / Foundations",
    repoName: "Scrooge-coin",
    problem:
      "Educational blockchain build covering transactions, blocks, and simplified consensus authority.",
    status: "shipped",
    featured: false,
    stack: ["Java"],
    excerpt:
      "A smaller blockchain system focused on core mechanics rather than production surface area.",
    outcome:
      "Useful for understanding transaction validation, chain structure, and simplified ledger logic.",
    proofs: [repoProof("Scrooge-coin")],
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
    slug: "laptop-price-task",
    title: "Laptop Price Task",
    category: "Data / ML / Analytics",
    label: "Data / ML / Regression",
    repoName: "laptop_price_task",
    problem:
      "Regression exercise focused on predicting laptop prices from a live dataset.",
    status: "shipped",
    featured: false,
    stack: ["Regression analysis", "Dataset modeling"],
    excerpt:
      "A focused modeling exercise built around price prediction rather than generic notebook practice.",
    outcome:
      "Part of the analytical track exploring applied prediction problems with real-world data.",
    proofs: [repoProof("laptop_price_task")],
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
    slug: "retail-task",
    title: "Retail Task",
    category: "Data / ML / Analytics",
    label: "Data / ML / Regression",
    repoName: "retail_task",
    problem:
      "Regression task predicting average customer purchase value from live retail data.",
    status: "shipped",
    featured: false,
    stack: ["Regression analysis", "Dataset modeling"],
    excerpt:
      "A compact analytics repo centered on purchase-value prediction and applied data reasoning.",
    outcome:
      "Extends the regression track into retail behavior and customer-value estimation.",
    proofs: [repoProof("retail_task")],
  },
  {
    slug: "jobcoach",
    title: "SupportEdge / JobCoach",
    category: "Web Apps / Frontend",
    label: "Web App / AI / Product",
    repoName: "JobCoach",
    problem:
      "Azure AI-supported coaching assistant with chat, auth, feedback flows, and responsive UI.",
    status: "shipped",
    featured: false,
    stack: ["JavaScript", "Firebase", "Azure AI", "HTML", "CSS"],
    excerpt:
      "Moves beyond a simple chat demo by layering authentication, persistence, and a cleaner user-facing product surface.",
    outcome:
      "A practical web product exercise combining AI tooling with front-end flow and user management.",
    proofs: [repoProof("JobCoach")],
  },
  {
    slug: "todo-list",
    title: "Todo List",
    category: "Web Apps / Frontend",
    label: "Web App / Productivity",
    repoName: "Todo-list",
    problem:
      "Multi-project todo app with CRUD, due-date logic, localStorage persistence, and theme switching.",
    status: "shipped",
    featured: false,
    stack: ["JavaScript", "HTML", "CSS", "localStorage"],
    excerpt:
      "A more complete productivity build than a simple checklist, with structure around state, projects, and due logic.",
    outcome: "Strong browser-side product thinking with no backend dependency.",
    proofs: [repoProof("Todo-list")],
  },
  {
    slug: "restaurant-page",
    title: "Restaurant Page",
    category: "Web Apps / Frontend",
    label: "Frontend / JavaScript Modules",
    repoName: "restaurant-page",
    problem:
      "Restaurant site generated entirely from JavaScript modules rather than static HTML.",
    status: "shipped",
    featured: false,
    stack: ["JavaScript", "HTML", "CSS"],
    excerpt:
      "A focused exercise in DOM composition, modular structure, and rendering interface content programmatically.",
    outcome:
      "Useful for moving from static pages into component-style front-end thinking.",
    proofs: [repoProof("restaurant-page")],
  },
  {
    slug: "library-app",
    title: "Library App",
    category: "Web Apps / Frontend",
    label: "Web App / Vanilla JavaScript",
    repoName: "Library-app",
    problem:
      "In-browser library manager with class-based book objects and state-driven re-rendering.",
    status: "shipped",
    featured: false,
    stack: ["JavaScript", "HTML", "CSS"],
    excerpt:
      "Built around add, remove, and read-state toggling rather than just a static card layout.",
    outcome:
      "A solid vanilla-JS build for thinking about data models and UI state together.",
    proofs: [repoProof("Library-app")],
  },
  {
    slug: "admin-dashboard",
    title: "Admin Dashboard",
    category: "Web Apps / Frontend",
    label: "Frontend / Layout Systems",
    repoName: "Admin-Dashboard",
    problem:
      "Grid-heavy dashboard layout study focused on dense interface structure and CSS composition.",
    status: "shipped",
    featured: false,
    stack: ["HTML", "CSS"],
    excerpt:
      "A front-end build where layout logic and information density mattered more than interactivity.",
    outcome:
      "Useful groundwork for structured interfaces and dashboard rhythm.",
    proofs: [repoProof("Admin-Dashboard")],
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
      },
      {
        kind: "case study",
        label: "Workshop write-up",
        href: "https://deeprajpandey.com/projects/cellular-automata-workshop.html",
      },
    ],
  },
  {
    slug: "coding-skill",
    title: "Coding Skill",
    category: "Practice / Experiments / Foundations",
    label: "Practice / Daily coding",
    repoName: "Coding-Skill",
    problem:
      "Daily Python exercises for keeping implementation muscles active and visible.",
    status: "in-progress",
    featured: false,
    stack: ["Python"],
    excerpt:
      "A repository maintained as an ongoing record of deliberate coding practice rather than a single polished app.",
    outcome: "Shows consistency, repetition, and public learning discipline.",
    proofs: [repoProof("Coding-Skill")],
  },
  {
    slug: "daily-codes",
    title: "Daily Codes",
    category: "Practice / Experiments / Foundations",
    label: "Practice / Repetition",
    repoName: "Daily_Codes",
    problem:
      "A running practice log for building fluency by shipping something small every day.",
    status: "in-progress",
    featured: false,
    stack: ["Python"],
    excerpt:
      "A lighter-weight repository for repetition, consistency, and visible growth over time.",
    outcome:
      "Supports the habit side of learning, not just the polished output side.",
    proofs: [repoProof("Daily_Codes")],
  },
  {
    slug: "ctfs",
    title: "CTFs",
    category: "Practice / Experiments / Foundations",
    label: "Security / Practice",
    repoName: "CTFs",
    problem:
      "Capture-the-flag exercises for security problem solving, scripting, and exploit pattern recognition.",
    status: "in-progress",
    featured: false,
    stack: ["Python"],
    excerpt:
      "A practice repo for staying close to hands-on security exercises rather than theory alone.",
    outcome:
      "Useful for sharpening security instincts and attacker-aware thinking.",
    proofs: [repoProof("CTFs")],
  },
  {
    slug: "calculator",
    title: "Calculator",
    category: "Practice / Experiments / Foundations",
    label: "Practice / Interface logic",
    repoName: "calculator",
    problem:
      "Browser calculator focused on interaction logic, state handling, and input flow.",
    status: "shipped",
    featured: false,
    stack: ["JavaScript", "HTML", "CSS"],
    excerpt: "A classic front-end foundations build centered on behavior.",
    outcome: "Good practice for event handling and UI state discipline.",
    proofs: [repoProof("calculator")],
  },
  {
    slug: "etch-a-sketch",
    title: "Etch-a-Sketch",
    category: "Practice / Experiments / Foundations",
    label: "Practice / DOM interaction",
    repoName: "etch-a-sketch",
    problem:
      "Grid-based drawing toy exploring pointer interaction and DOM-driven drawing mechanics.",
    status: "shipped",
    featured: false,
    stack: ["JavaScript", "HTML", "CSS"],
    excerpt:
      "Built to work through event-driven drawing and dynamic grid behavior in the browser.",
    outcome: "A strong interaction-focused foundations exercise.",
    proofs: [repoProof("etch-a-sketch")],
  },
  {
    slug: "rock-paper-scissors",
    title: "Rock Paper Scissors",
    category: "Practice / Experiments / Foundations",
    label: "Practice / Game logic",
    repoName: "rockPaperScissors",
    problem:
      "Simple browser game for control flow, state updates, and interactive feedback.",
    status: "shipped",
    featured: false,
    stack: ["JavaScript", "HTML", "CSS"],
    excerpt: "A compact exercise in logic, events, and user response loops.",
    outcome:
      "Useful early practice for turning program flow into interactive UI behavior.",
    proofs: [repoProof("rockPaperScissors")],
  },
  {
    slug: "tic-tac-toe",
    title: "Tic-Tac-Toe",
    category: "Practice / Experiments / Foundations",
    label: "Practice / Game state",
    repoName: "Tic-Tac-Toe",
    problem:
      "Browser tic-tac-toe implementation built around interactive game state and UI feedback.",
    status: "shipped",
    featured: false,
    stack: ["JavaScript", "HTML", "CSS"],
    excerpt:
      "A more stateful browser exercise than static UI work, with turn logic and outcome handling.",
    outcome:
      "Useful for practicing component logic before heavier applications.",
    proofs: [repoProof("Tic-Tac-Toe")],
  },
  {
    slug: "sign-up-form",
    title: "Sign-up Form",
    category: "Practice / Experiments / Foundations",
    label: "Practice / Forms",
    repoName: "Sign-up-Form",
    problem:
      "Imaginary service sign-up flow focused on form layout and front-end polish.",
    status: "shipped",
    featured: false,
    stack: ["HTML", "CSS"],
    excerpt:
      "A form-first build where structure, spacing, and readability mattered more than application logic.",
    outcome: "Good interface practice around forms and visual hierarchy.",
    proofs: [repoProof("Sign-up-Form")],
  },
  {
    slug: "landing-page-odin",
    title: "Landing Page (Odin)",
    category: "Practice / Experiments / Foundations",
    label: "Practice / Layout",
    repoName: "Landing-page-odin",
    problem:
      "Landing page build from Odin coursework focused on layout rhythm and visual hierarchy.",
    status: "shipped",
    featured: false,
    stack: ["HTML", "CSS"],
    excerpt:
      "A foundational front-end project centered on spacing, hierarchy, and page composition.",
    outcome:
      "Part of the early structure work that fed later interface builds.",
    proofs: [repoProof("Landing-page-odin")],
  },
  {
    slug: "odin-recipes",
    title: "Odin Recipes",
    category: "Practice / Experiments / Foundations",
    label: "Practice / Semantic HTML",
    repoName: "odin-recipes",
    problem:
      "Foundational recipe site used to practice semantic HTML and basic site structure.",
    status: "shipped",
    featured: false,
    stack: ["HTML"],
    excerpt:
      "A stripped-down markup exercise focused on structure before styling complexity.",
    outcome: "Early proof of disciplined HTML foundations.",
    proofs: [repoProof("odin-recipes")],
  },
  {
    slug: "project-recipes-the-odin-project",
    title: "Recipes Project (Odin)",
    category: "Practice / Experiments / Foundations",
    label: "Practice / Foundations",
    repoName: "Project-Recipes-The-Odin-Project",
    problem:
      "Another recipe-site iteration focused on markup, repetition, and information structure.",
    status: "shipped",
    featured: false,
    stack: ["HTML"],
    excerpt:
      "A parallel or follow-up foundations build reinforcing simple site architecture and content layout.",
    outcome:
      "Useful repetition on semantic structure and basic project hygiene.",
    proofs: [repoProof("Project-Recipes-The-Odin-Project")],
  },
  {
    slug: "processing",
    title: "Processing Studies",
    category: "Practice / Experiments / Foundations",
    label: "Experiments / Generative visuals",
    repoName: "Processing",
    problem:
      "Processing sketches exploring motion, geometry, and visual output through code.",
    status: "in-progress",
    featured: false,
    stack: ["Processing"],
    excerpt:
      "A visual experiments repository separate from product work, useful for testing motion ideas and computational drawing.",
    outcome: "Feeds the visual side of my builds. I find this really fun.",
    proofs: [repoProof("Processing")],
  },
  {
    slug: "orbitalweaves",
    title: "Orbital Weaves",
    category: "Practice / Experiments / Foundations",
    label: "Experiments / Motion",
    repoName: "orbitalweaves",
    problem:
      "Makerspace visual experiment exploring orbital motion and woven trajectories.",
    status: "shipped",
    featured: false,
    stack: ["JavaScript"],
    excerpt:
      "A smaller exploratory piece sitting closer to motion study than to product engineering.",
    outcome:
      "Useful for developing visual instincts that can later be translated into interface texture.",
    proofs: [repoProof("orbitalweaves")],
  },
];
