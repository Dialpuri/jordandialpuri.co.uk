import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../../index.css";
import SelectionsPage from "./SelectionsPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SelectionsPage />
  </StrictMode>,
);
