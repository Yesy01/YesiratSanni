import { offTheClock } from "./about.ts";

type LifeCategory = "Travel" | "Nigerian culture" | "Books" | "Hobbies" | "Personal reflections";

type LifeEntry = {
  slug: string;
  title: string;
  category: LifeCategory;
  body: string;
  photo: {
    src: string;
    alt: string;
    width: number;
    height: number;
    candidates: readonly { src: string; width: number }[];
    publication: "approved" | "private";
  };
};

const lifeEntries: readonly LifeEntry[] = [
  {
    slug: "off-the-clock",
    title: "Off the clock",
    category: "Hobbies",
    body: offTheClock,
    photo: {
      src: "/images/home/portrait-square-560.webp",
      alt: "Yesirat resting her chin on her hand by a window.",
      width: 560,
      height: 560,
      candidates: [360, 560, 720, 960].map((width) => ({ src: `/images/home/portrait-square-${width}.webp`, width })),
      publication: "approved",
    },
  },
];

export function getPublishedLifeEntries(entries: readonly LifeEntry[] = lifeEntries) {
  return entries.filter(({ photo }) => photo.publication === "approved");
}
