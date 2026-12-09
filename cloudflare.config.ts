import { defineConfig } from "cf/config";

export default defineConfig(() => ({
  worker: {
    name: "react-app",
    compatibilityDate: "2026-12-09",
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
}));
