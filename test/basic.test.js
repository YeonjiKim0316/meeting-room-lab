const test = require("node:test");
const assert = require("node:assert/strict");
const { isValidTime, isOverlapping, hasConflict } = require("../src/reservation.js");

const morning = { room: "소회의실", date: "2027-01-11", start: "10:00", end: "11:00" };

test("종료가 시작보다 늦으면 올바른 시간이다", () => {
  assert.equal(isValidTime({ start: "10:00", end: "11:00" }), true);
});

test("종료가 시작보다 빠르면 잘못된 시간이다", () => {
  assert.equal(isValidTime({ start: "11:00", end: "10:00" }), false);
});

test("10~11시와 10시 30분~11시 30분은 겹친다", () => {
  assert.equal(isOverlapping(morning, { start: "10:30", end: "11:30" }), true);
});

test("10~11시와 14~15시는 겹치지 않는다", () => {
  assert.equal(isOverlapping(morning, { start: "14:00", end: "15:00" }), false);
});

test("같은 회의실에서 시간이 겹치면 예약할 수 없다", () => {
  assert.equal(hasConflict([morning], { ...morning, start: "10:30", end: "11:30" }), true);
});

test("다른 회의실이면 시간이 겹쳐도 예약할 수 있다", () => {
  assert.equal(hasConflict([morning], { ...morning, room: "대회의실" }), false);
});

test("11시에 끝나는 예약과 11시에 시작하는 예약은 겹치지 않는다", () => {
  assert.equal(isOverlapping(morning, { start: "11:00", end: "12:00" }), false);
});
