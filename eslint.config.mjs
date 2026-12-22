import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,

  {
    files: ["**/*.js"],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },

    rules: {
      "no-unused-vars": "warn",
      "no-console": "off",
      "no-undef": "error",
      "semi": ["error", "always"],
      "quotes": ["error", "single"],
    },
  },
];