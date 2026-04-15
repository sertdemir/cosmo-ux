import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

/**
 * Unit/component tests for the design system.
 *
 * We intentionally run Vitest in jsdom (not in-browser) to keep CI fast and
 * dependency-free. Storybook's Vitest browser-integration can be re-enabled
 * later by adding a separate project — see commented block below.
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    css: true,
    include: [
      "src/**/*.{test,spec}.{ts,tsx}",
      "tests/**/*.{test,spec}.{ts,tsx}",
    ],
    exclude: ["node_modules", ".next", "storybook-static", "**/*.stories.*"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 70,
        statements: 70,
      },
      exclude: [
        "node_modules/**",
        ".next/**",
        "storybook-static/**",
        "**/*.stories.*",
        "**/*.config.*",
        "**/*.d.ts",
        "src/app/**",
        "tests/**",
        "figma/**",
        "scripts/**",
      ],
    },
  },
});
