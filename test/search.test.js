const test = require("node:test");
const assert = require("node:assert/strict");
const { searchByName } = require("../app.js");

const list = [{ name: "길동" }, { name: "하늘" }];

test("이름에 찾는 글자가 있는 조원만 남긴다", () => {
  assert.deepEqual(searchByName(list, "길동"), [{ name: "길동" }]);
});

test("찾는 글자가 빈칸이면 모두 남긴다", () => {
  assert.deepEqual(searchByName(list, ""), list);
});

test("앞뒤 빈칸은 빼고 찾는다", () => {
  assert.deepEqual(searchByName(list, " 길동 "), [{ name: "길동" }]);
});

test("없는 이름을 찾으면 빈 목록이다", () => {
  assert.deepEqual(searchByName(list, "바다"), []);
});
