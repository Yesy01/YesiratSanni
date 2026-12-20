export type ResearchRecord = {
  slug: string;
  kind: "interest" | "project" | "thesis";
  title: string;
  question?: string;
  summary?: string;
  preview?: string;
  status: "exploring" | "in-progress" | "completed";
  area?: string;
  dates?: string;
  contribution?: string;
  collaborators?: readonly string[];
  affiliation?: string;
  evidence?: readonly { label: string; href: string }[];
  visibility: "public" | "draft" | "archived";
  updatedAt?: string;
};

const researchRecords: readonly ResearchRecord[] = [
  {
    slug: "anonymous-credentials-thesis",
    kind: "thesis",
    title: "Privacy-preserving access through anonymous credentials",
    question: "How can individuals reliably access online services without compromising their privacy?",
    summary: "My thesis explores the use of anonymous credentials to enable privacy-preserving access to online services, investigating the relationship between identity, authentication, security and trust.",
    preview: "My thesis explores how anonymous credentials can help people access online services while protecting their privacy.",
    status: "in-progress",
    area: "Undergraduate thesis",
    visibility: "public",
  },
  {
    slug: "post-quantum-identity-management",
    kind: "project",
    title: "Post-quantum cryptography and identity management",
    summary: "Worked on online key management, exploring lattice-based cryptography, digital certificates and secure authentication in the context of post-quantum systems.",
    status: "completed",
    area: "Research Assistant",
    visibility: "public",
  },
  ...[
    ["cryptography-and-trust", "Applied cryptography"],
    ["anonymous-credentials-and-zero-knowledge", "Anonymous credentials and zero-knowledge proofs"],
    ["lattice-based-and-post-quantum", "Lattice-based and post-quantum cryptography"],
    ["computational-security", "Computational security and identity management"],
    ["decentralised-trust", "Decentralised trust"],
    ["ai-and-cognition", "AI and human cognition"],
  ].map(([slug, title]): ResearchRecord => ({
    slug, title, kind: "interest", status: "exploring", visibility: "public",
  })),
];

export function getPublicResearch(records: readonly ResearchRecord[] = researchRecords) {
  return records.filter(({ visibility }) => visibility === "public");
}

export function getResearchPreview(records: readonly ResearchRecord[] = researchRecords) {
  const published = getPublicResearch(records);
  return published.find(({ kind, status }) => kind === "thesis" && status === "in-progress")
    ?? published.find(({ status }) => status === "in-progress")
    ?? published.find(({ kind }) => kind === "interest")
    ?? null;
}
