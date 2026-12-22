const test = require("node:test");
const assert = require("node:assert/strict");
const { checkTitle } = require("../src/reservation.js");

test("주간 회의는 쓸 수 있다", () => {
  assert.equal(checkTitle({ title: "주간 회의" }), "");
});

test("두 글자는 쓸 수 있다", () => {
  assert.equal(checkTitle({ title: "회의" }), "");
});

test("한 글자는 막는다", () => {
  assert.notEqual(checkTitle({ title: "회" }), "");
});

test("빈칸을 빼고 한 글자면 막는다", () => {
  assert.notEqual(checkTitle({ title: " 회 " }), "");
});

test("스무 글자는 쓸 수 있다", () => {
  assert.equal(checkTitle({ title: "가".repeat(20) }), "");
});

test("스물한 글자는 막는다", () => {
  assert.notEqual(checkTitle({ title: "가".repeat(21) }), "");
});
