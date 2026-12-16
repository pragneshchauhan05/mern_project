
import security from "eslint-plugin-security";

export default [
  {
    files: ["src/**/*.js", "tests/**/*.js"],

    plugins: {
      security,
    },

    rules: {
      ...security.configs.recommended.rules,
    },
  },
];
