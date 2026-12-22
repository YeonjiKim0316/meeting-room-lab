// 3일차 협업 스프린트용 테스트예요.
// 내 이슈의 { skip: ... } 부분을 지우면 검사가 켜져요.
const test = require("node:test");
const assert = require("node:assert/strict");
const { members } = require("../app.js");

function checkMember(member) {
  assert.notEqual(member.name, "", "name을 채워요");
  assert.notEqual(member.field, "", "field를 채워요");
  assert.notEqual(member.intro, "", "intro를 채워요");
  assert.match(member.github, /^[A-Za-z0-9-]+$/, "github에는 아이디만 써요");
}

test("이슈 A: 조원 1 소개를 채웠다", { skip: "아직 안 채웠어요" }, () => {
  checkMember(members[0]);
});

test("이슈 B: 조원 2 소개를 채웠다", { skip: "아직 안 채웠어요" }, () => {
  checkMember(members[1]);
});

test("이슈 C: 조원 3 소개를 채웠다", { skip: "아직 안 채웠어요" }, () => {
  checkMember(members[2]);
});

test("이슈 D: 조원 4 소개를 채웠다", { skip: "아직 안 채웠어요" }, () => {
  checkMember(members[3]);
});
