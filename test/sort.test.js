const test = require("node:test");
const assert = require("node:assert/strict");
const { sortByName } = require("../app.js");

test("이름을 가나다순으로 놓는다", () => {
  const list = [{ name: "하늘" }, { name: "가람" }];
  assert.deepEqual(sortByName(list), [{ name: "가람" }, { name: "하늘" }]);
});

test("이름이 같으면 원래 순서를 지킨다", () => {
  const list = [{ name: "하늘", github: "first" }, { name: "하늘", github: "second" }];
  assert.deepEqual(sortByName(list), list);
});

test("빈 목록이면 빈 목록이다", () => {
  assert.deepEqual(sortByName([]), []);
});
