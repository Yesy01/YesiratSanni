const owner = process.env.GITHUB_REPOSITORY_OWNER;
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isGithubActions = process.env.GITHUB_ACTIONS === "true";
const pagesBasePath = process.env.PAGES_BASE_PATH;
const isUserSite =
  Boolean(owner) &&
  Boolean(repository) &&
  repository.toLowerCase() === `${owner.toLowerCase()}.github.io`;

export const basePath =
  pagesBasePath ??
  (isGithubActions && repository && !isUserSite ? `/${repository}` : "");

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (owner && repository
    ? isUserSite
      ? `https://${owner}.github.io`
      : `https://${owner}.github.io/${repository}`
    : `https://yesy01.github.io${basePath}`);
