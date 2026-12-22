const test = require("node:test");
const assert = require("node:assert/strict");
const { checkBusinessHours } = require("../src/reservation.js");

test("10~11시는 예약할 수 있다", () => {
  assert.equal(checkBusinessHours({ start: "10:00", end: "11:00" }), "");
});

test("9시 시작과 18시 종료는 예약할 수 있다", () => {
  assert.equal(checkBusinessHours({ start: "09:00", end: "18:00" }), "");
});

test("8시 30분 시작은 막는다", () => {
  assert.notEqual(checkBusinessHours({ start: "08:30", end: "09:30" }), "");
});

test("18시 30분 종료는 막는다", () => {
  assert.notEqual(checkBusinessHours({ start: "17:30", end: "18:30" }), "");
});
