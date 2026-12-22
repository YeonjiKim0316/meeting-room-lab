// ---------- 여기를 고쳐요: 우리 조와 조원 소개 ----------

const team = {
  name: "우리 조",
  intro: "함께 배우고 함께 만들어요.",
};

// github에는 주소가 아니라 아이디만 써요.
const members = [
  // 이슈 A: 조원 1
  {
    name: "길동",
    field: "웹",
    intro: "산책을 좋아하고 천천히 배워요.",
    github: "octocat",
  },

  // 이슈 B: 조원 2
  {
    name: "하늘",
    field: "데이터",
    intro: "표를 보면 정리하고 싶어져요.",
    github: "github",
  },

  // 이슈 C: 조원 3
  {
    name: "가람",
    field: "디자인",
    intro: "색 고르는 시간이 제일 즐거워요.",
    github: "actions",
  },

  // 이슈 D: 조원 4
  {
    name: "보리",
    field: "웹",
    intro: "작은 도구를 만들어 쓰는 것을 좋아해요. 요즘은 매일 커밋 하나씩 남기는 연습을 하고 있어요.",
    github: "dependabot",
  },
];

// ---------- 화면에서 쓰는 함수 ----------
// 함수는 재료를 넣으면 결과를 돌려주는 상자예요.

// 이름을 쓴 조원만 골라요.
function visibleMembers(list) {
  return list.filter((member) => member.name !== "");
}

// 조원의 GitHub 주소를 만들어요.
function githubUrl(member) {
  return `https://github.com/${member.github}`;
}

// ---------- 4일차에 AI와 함께 만들 기능 ----------

// 이슈 E: 이름에 찾는 글자가 들어 있는 조원만
function searchByName(list, word) {
  return list.filter((member) => member.name.includes(word.trim()));
}

// 이슈 F: 고른 관심 분야의 조원만
function filterByField(list, field) {
  if (field === "") return list;
  return list.filter((member) => member.field.trim() === field);
}

// 이슈 G: 이름을 가나다순으로
function sortByName(list) {
  return [...list].sort((a, b) => a.name.localeCompare(b.name, "ko"));
}

// 이슈 H: 긴 소개는 40자까지만
function shortenIntro(intro) {
  if (intro.length <= 40) return intro;
  return `${intro.slice(0, 40)}…`;
}

// 화면에 보이는 조원 수를 글로 만들어요.
function countText(list) {
  return `조원 ${list.length}명`;
}

// ---------- 화면 그리기 ----------

function createCard(member) {
  const card = document.createElement("li");

  const photo = document.createElement("img");
  photo.src = `https://github.com/${member.github}.png?size=96`;
  photo.alt = `${member.name}의 프로필 사진`;

  const name = document.createElement("h3");
  name.textContent = member.name;

  const field = document.createElement("p");
  field.className = "field";
  field.textContent = member.field;

  const intro = document.createElement("p");
  intro.textContent = shortenIntro(member.intro);

  const link = document.createElement("a");
  link.href = githubUrl(member);
  link.textContent = "GitHub 보기";

  card.append(photo, name, field, intro, link);
  return card;
}

function drawMembers() {
  const word = document.querySelector("#search").value;
  const field = document.querySelector("#field").value;
  const found = searchByName(filterByField(visibleMembers(members), field), word);
  document.querySelector("#members").replaceChildren(...sortByName(found).map(createCard));
  document.querySelector("#count").textContent = countText(found);
  document.querySelector("#empty").hidden = found.length > 0;
}

function start() {
  document.querySelector("#team-name").textContent = team.name;
  document.querySelector("#team-intro").textContent = team.intro;

  const fields = new Set(visibleMembers(members).map((member) => member.field));
  for (const field of fields) {
    const option = document.createElement("option");
    option.textContent = field;
    document.querySelector("#field").append(option);
  }

  document.querySelector("#search").addEventListener("input", drawMembers);
  document.querySelector("#field").addEventListener("change", drawMembers);
  document.querySelector("#theme").addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
  drawMembers();
}

if (typeof document !== "undefined") start();

// 테스트에서도 같은 함수를 쓸 수 있게 내보내요.
if (typeof module !== "undefined") {
  module.exports = {
    team,
    members,
    visibleMembers,
    githubUrl,
    searchByName,
    filterByField,
    sortByName,
    shortenIntro,
    countText,
  };
}
