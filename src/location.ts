/**
 * The current page's path, usable while rendering. In the browser it is read
 * from the URL; during pre-rendering (scripts/prerender.mjs) there is no
 * window, so the path of the page being built is set with setServerPath.
 */

let serverPath = "/";

export function setServerPath(path: string) {
  serverPath = path;
}

export function currentPath() {
  const path =
    typeof window === "undefined" ? serverPath : window.location.pathname;
  return path.replace(/index\.html$/, "");
}
