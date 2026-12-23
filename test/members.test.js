// 3일차 협업 스프린트용 테스트예요.
// 이름을 채운 조원만 검사해요. 아직 빈 칸은 건너뛰어요.
const test = require("node:test");
const assert = require("node:assert/strict");
const { members } = require("../app.js");

function skipEmpty(member) {
  return { skip: member.name === "" && "아직 안 채웠어요" };
}

function checkMember(member) {
  assert.notEqual(member.field, "", "field를 채워요");
  assert.notEqual(member.intro, "", "intro를 채워요");
  assert.match(member.github, /^[A-Za-z0-9-]+$/, "github에는 아이디만 써요");
}

test("이슈 A: 조원 1 소개를 채웠다", skipEmpty(members[0]), () => {
  checkMember(members[0]);
});

test("이슈 B: 조원 2 소개를 채웠다", skipEmpty(members[1]), () => {
  checkMember(members[1]);
});

test("이슈 C: 조원 3 소개를 채웠다", skipEmpty(members[2]), () => {
  checkMember(members[2]);
});

test("이슈 D: 조원 4 소개를 채웠다", skipEmpty(members[3]), () => {
  checkMember(members[3]);
});
