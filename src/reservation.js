// 예약 규칙을 계산하는 함수 모음이에요. 화면은 app.js가 맡아요.
// 예약 하나의 모양:
// { title: "주간 회의", room: "소회의실", people: 3, date: "2027-01-11", start: "10:00", end: "11:00" }

const ROOMS = [
  { name: "소회의실", capacity: 4 },
  { name: "중회의실", capacity: 8 },
  { name: "대회의실", capacity: 20 },
];

const OPEN_TIME = "09:00";
const CLOSE_TIME = "18:00";
const MAX_MINUTES = 120;
// "10:30" -> 630 (0시부터 센 분)
function toMinutes(time) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

// 종료가 시작보다 늦어야 해요.
function isValidTime(reservation) {
  return toMinutes(reservation.end) > toMinutes(reservation.start);
}

// 두 예약의 시간이 겹치면 true
function isOverlapping(a, b) {
  return toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end);
}

// 같은 회의실, 같은 날짜에 시간이 겹치는 예약이 있으면 true
function hasConflict(reservations, newReservation) {
  return reservations.some(
    (item) =>
      item.room === newReservation.room &&
      item.date === newReservation.date &&
      isOverlapping(item, newReservation)
  );
}

// ---------- 3일차 협업 스프린트에서 채울 함수 ----------

// 이슈 A: 날짜, 시작 시각이 빠른 순서로 정렬한 새 배열
function sortByStart(reservations) {
  return [...reservations].sort((a, b) =>
    `${a.date} ${a.start}`.localeCompare(`${b.date} ${b.start}`)
  );
}

// 이슈 B: 고른 회의실의 예약만. room이 ""이면 전체
function filterByRoom(reservations, room) {
  if (room === "") return reservations;
  return reservations.filter((item) => item.room === room);
}

// 이슈 C: 회의 길이(분). 10:00~11:30이면 90
function getDurationMinutes(reservation) {
  return toMinutes(reservation.end) - toMinutes(reservation.start);
}

// 이슈 D: "소회의실 (4명)"처럼 정원을 붙인 이름
function formatRoomLabel(room) {
  return `${room.name} (${room.capacity}명)`;
}

// ---------- 4일차에 AI와 함께 채울 규칙 ----------
// 문제가 없으면 "", 문제가 있으면 화면에 보여 줄 문장을 돌려줘요.

// 이슈 E: 업무 시간
function checkBusinessHours(reservation) {
  const isOpen =
    toMinutes(reservation.start) >= toMinutes(OPEN_TIME) &&
    toMinutes(reservation.end) <= toMinutes(CLOSE_TIME);
  return isOpen ? "" : `${OPEN_TIME}~${CLOSE_TIME} 사이에만 예약할 수 있어요.`;
}

// 이슈 F: 최대 예약 시간
function checkMaxDuration(reservation) {
  if (getDurationMinutes(reservation) <= MAX_MINUTES) return "";
  return `한 번에 ${MAX_MINUTES}분까지만 예약할 수 있어요.`;
}

// 이슈 G: 회의실 정원
function checkCapacity(reservation) {
  const room = ROOMS.find((item) => item.name === reservation.room);
  if (reservation.people <= room.capacity) return "";
  return `${room.name}은 ${room.capacity}명까지 쓸 수 있어요.`;
}

// 이슈 H: 회의 이름 길이
function checkTitle(reservation) {
  const length = reservation.title.trim().length;
  return length >= 2 && length <= 20 ? "" : "회의 이름은 2~20자로 써 주세요.";
}

// 회의 이름에 검색어가 들어간 예약만. 검색어가 비면 전체
function searchByTitle(reservations, keyword) {
  const word = keyword.trim();
  if (word === "") return reservations;
  return reservations.filter((item) => item.title.includes(word));
}

// 모든 규칙을 검사해 문제 문장을 모아요. 빈 배열이면 예약할 수 있어요.
function validateReservation(reservations, newReservation) {
  if (!isValidTime(newReservation)) {
    return ["종료 시각은 시작 시각보다 늦어야 해요."];
  }
  const messages = [
    checkBusinessHours(newReservation),
    checkMaxDuration(newReservation),
    checkCapacity(newReservation),
    checkTitle(newReservation),
  ];
  if (hasConflict(reservations, newReservation)) {
    messages.push("그 시간에는 이미 예약이 있어요.");
  }
  return messages.filter((message) => message !== "");
}

// 테스트(Node.js)에서도 같은 함수를 쓸 수 있게 내보내요.
if (typeof module !== "undefined") {
  module.exports = {
    ROOMS,
    toMinutes,
    isValidTime,
    isOverlapping,
    hasConflict,
    sortByStart,
    filterByRoom,
    getDurationMinutes,
    formatRoomLabel,
    checkBusinessHours,
    checkMaxDuration,
    checkCapacity,
    checkTitle,
    searchByTitle,
    validateReservation,
  };
}
