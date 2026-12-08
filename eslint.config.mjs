import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintConfigPrettier from "eslint-config-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  eslintConfigPrettier,
  {
    rules: {
      // TypeScript strict + brief requirement: no `any` allowed.
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Prisma 7 generated client — machine-generated, lives under src/ because
    // Prisma 7 requires a custom output path. Already gitignored.
    "src/generated/**",
    // Cypress E2E test suite & CommonJS config (Modul 5)
    "cypress/**",
    "cypress.config.js",
  ]),
]);

export default eslintConfig;
