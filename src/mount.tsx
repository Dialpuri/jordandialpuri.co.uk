import { StrictMode, type ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

/**
 * Starts a page. Built pages arrive with their HTML already rendered
 * (scripts/prerender.mjs), which React takes over; in development the root
 * is empty and is rendered from scratch.
 */
export function mount(page: ReactNode) {
  const root = document.getElementById("root")!;
  const tree = <StrictMode>{page}</StrictMode>;
  if (root.hasChildNodes()) hydrateRoot(root, tree);
  else createRoot(root).render(tree);
}
