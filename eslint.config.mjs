import nextPlugin from "@next/eslint-plugin-next";
import tseslint from "typescript-eslint";

/**
 * Narrow ESLint config — Biome is the primary linter/formatter. This file
 * only runs the Next.js-specific rules that Biome does not cover.
 */
export default tseslint.config(
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "storybook-static/**",
      "coverage/**",
      "dist/**",
      "build/**",
      "next-env.d.ts",
      "*.config.*",
      "scripts/**",
      "figma/**",
      "commitlint.config.mjs",
      "eslint.config.mjs",
    ],
  },
  {
    files: ["**/*.{js,jsx,ts,tsx,mjs,cjs}"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      "@next/next": nextPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
    },
  },
);
