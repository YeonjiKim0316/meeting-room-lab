const test = require("node:test");
const assert = require("node:assert/strict");
const { team, members, visibleMembers, githubUrl } = require("../app.js");

test("조 이름이 있다", () => {
  assert.notEqual(team.name, "");
});

test("조원 칸이 네 개다", () => {
  assert.equal(members.length, 4);
});

test("이름을 쓴 조원만 보여 준다", () => {
  const list = [{ name: "길동" }, { name: "" }];
  assert.deepEqual(visibleMembers(list), [{ name: "길동" }]);
});

test("첫 번째 조원의 GitHub 주소를 만든다", () => {
  assert.equal(githubUrl(members[0]), `https://github.com/${members[0].github}`);
});

test("전화번호가 들어 있지 않다", () => {
  assert.doesNotMatch(JSON.stringify({ team, members }), /01\d[- ]?\d{3,4}[- ]?\d{4}/);
});

test("이메일 주소가 들어 있지 않다", () => {
  assert.doesNotMatch(JSON.stringify({ team, members }), /@/);
});

test("조원마다 자기 GitHub 주소로 연결한다", () => {
  assert.equal(githubUrl({ github: "second" }), "https://github.com/second");
});
