// コードの書き方の自動チェック（npm run lint）。公開前とプルリクエストで GitHub Actions が実行する
import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["_site/", ".claude/"] },
  js.configs.recommended,
  {
    files: ["assets/**/*.js"],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["scripts/**/*.mjs", "*.mjs"],
    languageOptions: { globals: globals.node },
  },
  {
    rules: {
      eqeqeq: "error",
      "no-var": "error",
      "prefer-const": "error",
    },
  },
];
