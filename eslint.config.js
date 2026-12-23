// 코드 검사(lint) 규칙이에요. 4일차 5교시에 CI에 붙여요.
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
