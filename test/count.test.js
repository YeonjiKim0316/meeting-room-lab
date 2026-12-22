const test = require("node:test");
const assert = require("node:assert/strict");
const { countText } = require("../app.js");

test("조원 수를 글로 보여 준다", () => {
  assert.equal(countText([{ name: "길동" }, { name: "하늘" }]), "조원 2명");
});

test("한 명이어도 같은 모양이다", () => {
  assert.equal(countText([{ name: "길동" }]), "조원 1명");
});

test("아무도 없으면 0명이다", () => {
  assert.equal(countText([]), "조원 0명");
});
