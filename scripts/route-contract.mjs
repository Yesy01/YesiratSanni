import { indexableRoutes, unlistedRoutes } from "../src/data/routes.ts";

export const contentRoutes = [...indexableRoutes, ...unlistedRoutes];

if (contentRoutes.some((route) => !/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*$/.test(route)) ||
    new Set(contentRoutes).size !== contentRoutes.length) {
  throw new Error("The content route contract contains invalid or duplicate routes.");
}
