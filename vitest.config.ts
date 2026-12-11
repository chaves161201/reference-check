import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  test: {
    env: {
      ...(process.env.HTTPS_PROXY ? {
        HTTPS_PROXY: process.env.HTTPS_PROXY,
        NODE_USE_ENV_PROXY: "1",
      } : {}),
      ...(process.env.NODE_EXTRA_CA_CERTS ? { NODE_EXTRA_CA_CERTS: process.env.NODE_EXTRA_CA_CERTS } : {}),
    },
  },
});
