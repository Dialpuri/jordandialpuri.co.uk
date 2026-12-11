import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import CootPage from "./CootPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CootPage />
  </StrictMode>,
);
