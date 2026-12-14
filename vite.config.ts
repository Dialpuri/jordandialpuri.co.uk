import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "",
  build: {
    rollupOptions: {
      // One entry per page, so /presentations/ and the /coot/ pages are served
      // without any client-side routing.
      input: {
        main: "index.html",
        presentations: "presentations/index.html",
        coot: "coot/index.html",
        cootSelections: "coot/selections/index.html",
        cootCommands: "coot/commands/index.html",
      },
    },
  },
});
