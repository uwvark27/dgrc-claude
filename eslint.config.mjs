import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Claude Code worktrees are nested checkouts of this repo. Without
    // this, every source file is linted twice -- once here and once per
    // worktree, on whatever branch that worktree has checked out.
    ".claude/**",
  ]),
]);

export default eslintConfig;
