import { getPublishedPosts } from "./blog.ts";

export const indexableRoutes = [
  "/", "/about/", "/projects/", "/research/", "/now/", "/playground/", "/life/", "/blog/",
  ...getPublishedPosts().map(({ slug }) => `/blog/${slug}/`),
];

export const unlistedRoutes = ["/expressions/", "/podcast/"];
