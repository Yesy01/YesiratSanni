import { identity } from "./identity.ts";

export type WritingTopic =
  | "Technology"
  | "Mathematics"
  | "Psychology"
  | "Entrepreneurship"
  | "Nigeria"
  | "Education"
  | "Personal reflections";

export type BlogPost = {
  slug: string;
  title: string;
  publishedAt?: string;
  author: string;
  topics: readonly WritingTopic[];
  excerpt: string;
  body: readonly string[];
  visibility: "public" | "draft" | "archived";
};

const blogPosts: readonly BlogPost[] = [
  {
    slug: "learning-computer-science-in-the-age-of-llms",
    title: "Learning Computer Science in the Age of LLMs",
    publishedAt: "2026-01-13",
    visibility: "public",
    author: identity.compactName,
    topics: ["Technology", "Education"],
    excerpt:
      "A reflection on studying computer science seriously in a time when LLMs make speed easy to achieve and depth easier to fake.",
    body: [
      "Studying computer science right now feels strange.",
      "Everything is moving so fast that not using LLMs can make you feel almost obsolete. New tools appear every week, people are building faster than ever, and there is this constant pressure to keep up or get left behind. As a student, it can feel like everyone else has found some secret speed boost and you are sabotaging yourself if you do not use it too.",
      "And that is the trap.",
      "Because LLMs are genuinely useful, but they also make it very easy to confuse speed with understanding. You can get code quickly, explanations quickly, even decent-looking solutions quickly. But computer science is not just about producing answers. It is about learning how to think, how to reason, how to debug, and how to tell when something is correct and when it just looks correct.",
      "That difference matters more now, not less.",
      "What frustrates me is that the culture around learning is starting to reward smoothness over depth. Everything has to be faster, cleaner, more efficient, more optimised. But a lot of real learning is slow, or at least the kind that leads to mastery. It is getting stuck on a proof. It is writing bad code and figuring out why it is bad. It is realising you do not actually understand recursion, complexity, memory, or systems as well as you thought you did. None of that feels impressive in the moment, but that is where the substance comes from.",
      "The hard part is that refusing LLMs entirely does not feel realistic either. The field is changing too quickly for that. These tools are already part of how people learn, build, and work. Ignoring them completely can feel like insisting on walking while everyone else has access to a train. You might admire the principle, but you are still standing on the platform.",
      "For me, the line is this: I want LLMs to reduce friction, not replace thinking. I will use them to clarify syntax, unblock myself, explain a concept from a different angle, or help me find where to look. But I do not want them doing the part that is supposed to build my judgment. I do not want to become someone who can generate work without being able to defend it, adapt it, or rebuild it from first principles.",
      "That is the real risk of learning CS right now. Not that the tools exist, but that they can make shallow knowledge feel complete. They let you perform understanding before you actually have it. And if you are not careful, you can spend months feeling productive while becoming less honest about what you truly know.",
      "So yes, the times are moving fast. Yes, not using LLMs at all can feel like falling behind. But using them carelessly can leave you hollow in a different way. Faster, maybe. More productive on paper, maybe. But weaker where it counts.",
      "I think learning computer science seriously in this era means holding both truths at once: adapt to the tools, but protect your depth. Use the acceleration, but do not outsource the struggle. Because in the end, I do not just want to keep up. I want to actually know what I am doing.",
    ],
  },
];

export function getPublishedPosts(records: readonly BlogPost[] = blogPosts) {
  return records.filter(({ visibility }) => visibility === "public").sort(
    (left, right) => (right.publishedAt ?? "").localeCompare(left.publishedAt ?? "") || left.slug.localeCompare(right.slug),
  );
}

export function getLatestWriting(records: readonly BlogPost[] = blogPosts) {
  return getPublishedPosts(records)[0] ?? null;
}

export function getBlogPostBySlug(slug: string) {
  return getPublishedPosts().find((post) => post.slug === slug) ?? null;
}

export function formatPublicationDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}
