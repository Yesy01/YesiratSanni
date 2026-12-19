import { getPublishedPosts } from "../src/data/blog.ts";

// Add new static public pages here. Article routes follow the published records.
export const contentRoutes = [
  "/", "/about/", "/projects/", "/research/", "/now/", "/playground/", "/life/", "/expressions/", "/blog/", "/podcast/",
  ...getPublishedPosts().map(({ slug }) => `/blog/${slug}/`),
];

if (contentRoutes.some((route) => !/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*$/.test(route)) ||
    new Set(contentRoutes).size !== contentRoutes.length) {
  throw new Error("The content route contract contains invalid or duplicate routes.");
}
