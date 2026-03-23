const owner = process.env.GITHUB_REPOSITORY_OWNER;
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isGithubActions = process.env.GITHUB_ACTIONS === "true";
const isUserSite =
  Boolean(owner) &&
  Boolean(repository) &&
  repository.toLowerCase() === `${owner.toLowerCase()}.github.io`;

export const basePath =
  isGithubActions && repository && !isUserSite ? `/${repository}` : "";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (owner && repository
    ? isUserSite
      ? `https://${owner}.github.io`
      : `https://${owner}.github.io/${repository}`
    : "https://yesiratsanni.com");
