// 코드 검사(lint) 규칙이에요. GitHub Actions의 lint 작업이 써요.
const shared = require("./src/reservation.js");

const readonly = (names) => Object.fromEntries(names.map((name) => [name, "readonly"]));

module.exports = [
  {
    files: ["**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: readonly(["document", "localStorage", "FormData", "Option", "confirm"]),
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": ["error", { args: "none" }],
      "prefer-const": "error",
      eqeqeq: "error",
    },
  },
  {
    // app.js는 reservation.js의 함수를 그대로 써요.
    files: ["src/app.js"],
    languageOptions: { globals: readonly(Object.keys(shared)) },
  },
];
