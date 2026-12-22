# 카드 3-1. 조 저장소 준비하기
> 3일차 1교시 · 예상 시간 25분 · 조 활동(2~4명)

## 목표
- 조 이름의 Organization(조직)에 이틀 동안 키울 저장소를 만들어요.
- 1차에서 배운 브랜치와 머지를 다시 손에 익혀요.
- 조원 모두 저장소를 받아 페이지를 열고 테스트를 돌려요.

## 시작 전 상태
- `node -v`를 치면 버전이 나와요.
- 조장 1명을 정했어요. 조장은 화면을 공유해요.

## 한눈에 보기
```mermaid
flowchart LR
  T["강사 템플릿"] -- "Use this template" --> O["조 조직의 저장소"]
  O -- clone --> A["조장 컴퓨터"]
  O -- clone --> B["조원 컴퓨터"]
```

## 따라 하기

### 1. 조장: 조직 만들기
1. 내 사진 → **Your organizations** → **New organization** → **Create a free organization**을 눌러요.

   ![새 Organization 만들기: Free 플랜과 이름 칸](img/14-new-org.svg)
2. 이름은 영어 조 이름(예: `git-class-team3`)이에요. 이미 있으면 숫자를 붙여요.
3. 초대 화면에서 조원 아이디를 모두 넣어요.
4. 조직 **Settings → Member privileges → Base permissions**를 **Write**로 바꿔요.

### 2. 조원: 초대 수락하기
메일이나 GitHub 알림에서 **Join**을 눌러요. 그다음 조장이 3번과 4번을 하는 동안 아래 복습을 해요.

#### 복습: 브랜치부터 머지까지 (10분)
Git Bash를 열고, 먼저 기억나는 대로 쳐 봐요. 막히면 아래 명령을 펼쳐요.
1. 바탕화면에 `warm-up` 폴더를 만들고 Git을 시작해요.
2. `menu.md`에 `점심: 김밥`을 써서 커밋해요.
3. `feature/drink` 브랜치를 만들고, `음료: 커피` 한 줄을 더해 커밋해요.
4. `main`으로 돌아와 머지하고 기록을 봐요.

<details>
<summary>명령 보기</summary>

```bash
cd ~/Desktop
mkdir warm-up
cd warm-up
git init
echo "점심: 김밥" > menu.md
git add menu.md
git commit -m "점심 메뉴 추가"
git switch -c feature/drink
echo "음료: 커피" >> menu.md
git commit -am "음료 추가"
git switch main
git merge feature/drink
git log --oneline
```

</details>

커밋 두 개가 보이고 `menu.md`에 두 줄이 있으면 성공이에요. 조장은 저장소를 만든 뒤 시간이 남으면 해요.

### 3. 조장: 저장소 만들기
1. 강사가 준 템플릿 주소에서 **Use this template → Create a new repository**를 눌러요.
2. **Include all branches**를 체크해요. 늦었을 때 따라잡는 완성본이 함께 와요.
3. **Owner**는 조직, 이름은 `meeting-room`, **Public**으로 만들어요.

### 4. 조장: Actions 깨우기
1. 저장소 **Actions** 탭에서 **준비 확인**이 초록인지 봐요.
2. 실행이 없으면 왼쪽 **준비 확인 → Run workflow → Run workflow**를 눌러요. 3일차 5교시 전에 한 번은 초록이어야 해요.

### 5. 모두: 받아서 열어 보기
```bash
cd ~/Desktop
git clone https://github.com/조직이름/meeting-room.git
cd meeting-room
npm test
```
`pass 6`, `skipped 4`가 나오면 성공이에요. `index.html`을 더블클릭해 예약을 하나 넣어 봐요.

## 다 됐는지 확인
- 조장은 저장소 주소를, 조원은 `npm test` 결과를 채팅에 올려요.

## 막혔을 때
- **Owner에 조직이 안 보여요**: 저장소는 조장이 만들어요.
- **`node`나 `npm`을 찾을 수 없대요**: Node.js LTS를 설치하고 터미널을 완전히 닫았다가 열어요.
- **PowerShell에서 `npm`이 막혀요**: Git Bash에서 해요. 안 되면 `node --test`를 써요.
- **예약이 다른 사람에게 안 보여요**: 정상이에요. 예약은 내 브라우저에만 저장돼요.
