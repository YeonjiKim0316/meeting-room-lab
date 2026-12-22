const test = require("node:test");
const assert = require("node:assert/strict");
const { checkMaxDuration } = require("../src/reservation.js");

test("60분은 예약할 수 있다", () => {
  assert.equal(checkMaxDuration({ start: "10:00", end: "11:00" }), "");
});

test("딱 120분은 예약할 수 있다", () => {
  assert.equal(checkMaxDuration({ start: "10:00", end: "12:00" }), "");
});

test("150분은 막는다", () => {
  assert.notEqual(checkMaxDuration({ start: "10:00", end: "12:30" }), "");
});
