const test = require("node:test");
const assert = require("node:assert/strict");
const { filterByField } = require("../app.js");

const list = [{ name: "길동", field: "웹" }, { name: "하늘", field: "데이터" }];

test("고른 관심 분야의 조원만 남긴다", () => {
  assert.deepEqual(filterByField(list, "웹"), [{ name: "길동", field: "웹" }]);
});

test("분야가 빈칸이면 모두 남긴다", () => {
  assert.deepEqual(filterByField(list, ""), list);
});

test("조원이 빈칸을 붙여 써도 찾는다", () => {
  const spaced = [{ name: "길동", field: "웹 " }];
  assert.deepEqual(filterByField(spaced, "웹"), spaced);
});

test("아무도 없는 분야를 고르면 빈 목록이다", () => {
  assert.deepEqual(filterByField(list, "디자인"), []);
});
