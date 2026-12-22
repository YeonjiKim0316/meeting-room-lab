// 3일차 협업 스프린트용 테스트예요.
// 맡은 이슈의 함수를 채운 뒤, 그 테스트의 { skip: ... } 부분을 지우면 검사가 켜져요.
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  sortByStart,
  filterByRoom,
  getDurationMinutes,
  formatRoomLabel,
} = require("../src/reservation.js");

const early = { room: "소회의실", date: "2027-01-11", start: "09:00", end: "10:00" };
const late = { room: "대회의실", date: "2027-01-11", start: "15:00", end: "16:30" };
const nextDay = { room: "소회의실", date: "2027-01-12", start: "09:00", end: "09:30" };

test("이슈 A: 날짜와 시작 시각이 빠른 순서로 정렬한다", { skip: "아직 안 만들었어요" }, () => {
  const original = [nextDay, late, early];
  assert.deepEqual(sortByStart(original), [early, late, nextDay]);
  assert.deepEqual(original, [nextDay, late, early], "원래 배열은 그대로여야 해요");
});

test("이슈 B: 고른 회의실의 예약만 남긴다", { skip: "아직 안 만들었어요" }, () => {
  assert.deepEqual(filterByRoom([early, late, nextDay], "소회의실"), [early, nextDay]);
  assert.deepEqual(filterByRoom([early, late], ""), [early, late]);
});

test("이슈 C: 회의 길이를 분으로 계산한다", { skip: "아직 안 만들었어요" }, () => {
  assert.equal(getDurationMinutes(early), 60);
  assert.equal(getDurationMinutes(late), 90);
});

test("이슈 D: 회의실 이름에 정원을 붙인다", { skip: "아직 안 만들었어요" }, () => {
  assert.equal(formatRoomLabel({ name: "소회의실", capacity: 4 }), "소회의실 (4명)");
});
