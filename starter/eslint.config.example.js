// 코드 검사(lint) 규칙이에요. GitHub Actions의 lint 작업이 써요.
module.exports = [
  {
    files: ["**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: { document: "readonly", window: "readonly" },
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": ["error", { args: "none" }],
      "prefer-const": "error",
      eqeqeq: "error",
    },
  },
];
