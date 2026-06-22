/** GitHub project-page path segment (migush.github.io/monty-lab/). */
export const GITHUB_PAGES_REPO_PATH = '/monty-lab';

/**
 * Router basename for dual hosting:
 * - github.io project pages: /monty-lab
 * - custom domain (or local dev): none
 */
export function getRouterBasename(hostname: string, pathname: string): string {
  if (hostname.endsWith('.github.io') && pathname.startsWith(GITHUB_PAGES_REPO_PATH)) {
    return GITHUB_PAGES_REPO_PATH;
  }
  return '';
}

export function detectRouterBasename(): string {
  return getRouterBasename(window.location.hostname, window.location.pathname);
}
