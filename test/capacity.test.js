const test = require("node:test");
const assert = require("node:assert/strict");
const { checkCapacity } = require("../src/reservation.js");

test("소회의실 3명은 예약할 수 있다", () => {
  assert.equal(checkCapacity({ room: "소회의실", people: 3 }), "");
});

test("소회의실 4명은 예약할 수 있다", () => {
  assert.equal(checkCapacity({ room: "소회의실", people: 4 }), "");
});

test("소회의실 5명은 막는다", () => {
  assert.notEqual(checkCapacity({ room: "소회의실", people: 5 }), "");
});
