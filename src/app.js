// 화면을 그리고 버튼을 처리해요. 예약 규칙은 reservation.js에 있어요.

const STORAGE_KEY = "meeting-room-reservations";

const form = document.querySelector("#reservation-form");
const messageList = document.querySelector("#messages");
const reservationList = document.querySelector("#reservation-list");
const roomSelect = document.querySelector("#room-select");
const roomFilter = document.querySelector("#room-filter");
const titleSearch = document.querySelector("#title-search");

// 예약은 이 브라우저에만 저장돼요.
let reservations = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
}

function showMessages(messages) {
  messageList.replaceChildren(
    ...messages.map((message) => {
      const item = document.createElement("li");
      item.textContent = message;
      return item;
    })
  );
}

function createRow(reservation) {
  const row = document.createElement("li");
  const text = document.createElement("span");
  const minutes = getDurationMinutes(reservation);
  const duration = minutes > 0 ? ` (${minutes}분)` : "";
  text.textContent =
    `${reservation.date} ${reservation.start}~${reservation.end}${duration} · ` +
    `${reservation.room} · ${reservation.title} · ${reservation.people}명`;

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.textContent = "취소";
  cancelButton.addEventListener("click", () => {
    reservations = reservations.filter((item) => item !== reservation);
    save();
    render();
  });

  row.append(text, cancelButton);
  return row;
}

function render() {
  const inRoom = filterByRoom(reservations, roomFilter.value);
  const visible = sortByStart(searchByTitle(inRoom, titleSearch.value));
  reservationList.replaceChildren(...visible.map(createRow));
}

for (const room of ROOMS) {
  roomSelect.add(new Option(formatRoomLabel(room), room.name));
  roomFilter.add(new Option(room.name, room.name));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const newReservation = { ...data, people: Number(data.people) };
  const messages = validateReservation(reservations, newReservation);
  showMessages(messages);
  if (messages.length > 0) return;
  reservations = [...reservations, newReservation];
  save();
  render();
});

roomFilter.addEventListener("change", render);
titleSearch.addEventListener("input", render);

render();
