/**
 * Server entry for pre-rendering (see scripts/prerender.mjs). Each built page
 * gets its HTML at build time, so search engines and slow connections see the
 * content before any JavaScript runs.
 */
import { StrictMode, type ComponentType } from "react";
import { renderToString } from "react-dom/server";
import { setServerPath } from "./location";
import App from "./App";
import PresentationsPage from "./PresentationsPage";
import OverviewPage from "./pages/coot/OverviewPage";
import SelectionsPage from "./pages/coot/SelectionsPage";
import CommandsPage from "./pages/coot/CommandsPage";

/** Every page, by URL path. Must match the entries in vite.config.ts. */
export const pages: Record<string, ComponentType> = {
  "/": App,
  "/presentations/": PresentationsPage,
  "/coot/": OverviewPage,
  "/coot/selections/": SelectionsPage,
  "/coot/commands/": CommandsPage,
};

export function render(path: string) {
  const Page = pages[path];
  setServerPath(path);
  // Wrapped exactly as mount() wraps it in the browser, so hydration matches.
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  );
}
