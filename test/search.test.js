const test = require("node:test");
const assert = require("node:assert/strict");
const { searchByTitle } = require("../src/reservation.js");

const list = [{ title: "주간 회의" }, { title: "신입 교육" }];

test("검색어가 들어간 회의만 남긴다", () => {
  assert.deepEqual(searchByTitle(list, "교육"), [{ title: "신입 교육" }]);
});

test("검색어가 비면 전체를 보여 준다", () => {
  assert.deepEqual(searchByTitle(list, "  "), list);
});

test("맞는 회의가 없으면 빈 목록이다", () => {
  assert.deepEqual(searchByTitle(list, "없는 회의"), []);
});
