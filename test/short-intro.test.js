const test = require("node:test");
const assert = require("node:assert/strict");
const { shortenIntro } = require("../app.js");

test("10자 소개는 그대로 보여 준다", () => {
  assert.equal(shortenIntro("가".repeat(10)), "가".repeat(10));
});

test("딱 40자 소개는 그대로 보여 준다", () => {
  assert.equal(shortenIntro("가".repeat(40)), "가".repeat(40));
});

test("41자 소개는 앞 40자 뒤에 …을 붙인다", () => {
  assert.equal(shortenIntro("가".repeat(41)), `${"가".repeat(40)}…`);
});
