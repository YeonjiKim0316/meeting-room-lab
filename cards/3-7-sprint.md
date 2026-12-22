# 카드 3-7. 협업 스프린트
> 3일차 7교시 · 예상 시간 35분 · 조 활동

## 목표
- 보드에서 이슈를 하나 맡아 기능 PR을 `develop`에 합쳐요.
- 다른 조원의 PR을 읽고 리뷰를 남겨요.

## 시작 전 상태
- 내 이름으로 된 이슈 A~D 중 하나가 보드에 있어요(카드 3-4).
- PR에 `test` 검사가 붙어요(카드 3-6).

## 한눈에 보기
```mermaid
flowchart LR
  I["이슈 맡기"] --> B["feature 브랜치"] --> C["빈칸 채우기"] --> T["npm test"] --> P["PR"] --> R["조원 리뷰"] --> M["develop에 머지"] --> D["카드가 Done으로"]
```

## 따라 하기

### 1. 시작하기
1. 보드에서 내 카드를 **In Progress**로 옮겨요.
2. 브랜치를 만들어요. 숫자는 내 이슈 번호예요.
   ```bash
   git switch develop
   git pull
   git switch -c feature/3-sort
   ```

### 2. 테스트 켜기
`test/sprint.test.js`에서 내 이슈의 `{ skip: "아직 안 만들었어요" }, `를 지우고 돌려요.
```bash
npm test
```
내 테스트가 실패해야 정상이에요.

### 3. 빈칸 채우기
함수는 **재료를 넣으면 결과를 돌려주는 상자**예요. `return` 뒤에 쓴 것이 결과예요.
```mermaid
flowchart LR
  A["재료<br/>소회의실, 4"] --> F["formatRoomLabel"] -- return --> B["결과<br/>소회의실 (4명)"]
```
`src/reservation.js`에서 내 함수를 찾아 `return` 줄을 지우고, 내 이슈의 코드를 붙여 넣어요. 그다음 `____` 한 곳만 채워요.

#### 이슈 D · 회의실 정원 보여 주기 (쉬움)
힌트: 회의실 이름은 `room.name`이에요. 정원(`capacity`)은 어떻게 쓸까요?
```js
  return `${room.name} (${____}명)`;
```

#### 이슈 C · 회의 길이 보여 주기 (쉬움)
힌트: 끝나는 시각에서 시작 시각(`start`)을 빼요. 끝나는 시각은 `end`예요.
```js
  return toMinutes(____) - toMinutes(reservation.start);
```

#### 이슈 B · 회의실별로 골라 보기 (보통)
힌트: 예약(`item`)의 회의실이, 화면에서 고른 회의실과 같은 것만 남겨요. 고른 회의실은 함수 이름 옆 괄호 안에 있어요.
```js
  if (room === "") return reservations;
  return reservations.filter((item) => item.room === ____);
```

#### 이슈 A · 예약을 시간순으로 보여 주기 (조금 어려움)
힌트: 두 예약 `a`와 `b`의 날짜와 시작 시각을 비교해요. `a` 쪽을 보고 `b` 쪽을 채워요.
```js
  return [...reservations].sort((a, b) =>
    `${a.date} ${a.start}`.localeCompare(`${b.date} ${____}`)
  );
```

`npm test`가 모두 통과하면 `index.html`을 새로고침해 화면에서도 확인해요.

### 4. PR 열기
```bash
git add src test
git commit -m "예약을 시간순으로 보여 주기"
git push -u origin feature/3-sort
```
PR 본문 첫 줄에 `Closes #내이슈번호`를 써요. base는 `develop`이에요.

### 5. 리뷰하고 머지하기
1. 다른 조원의 PR에서 **Files changed**를 읽고, 질문이나 의견을 한 줄 이상 남겨요.
2. 괜찮으면 **Approve**해요.
3. 승인과 `test`가 모두 초록이면 PR을 연 사람이 머지하고 **Delete branch**를 눌러요.
4. 보드에서 내 카드가 **Done**으로 갔는지 봐요.

## Copilot으로 해 보기 (손으로 한 번 끝낸 뒤에)
- 내 함수를 선택하고 Chat에 "이 코드를 한 줄씩 설명해 줘"라고 물어요. PR 설명에 내 말로 옮겨 써요.

## 다 됐는지 확인
- 머지된 내 PR 주소와 보드 화면을 채팅에 올려요.

## 막혔을 때
- **`____ is not defined`가 나와요**: 빈칸이 남아 있어요. 밑줄 네 개를 지우고 답을 써요.
- **`SyntaxError`가 나와요**: 괄호나 백틱(`` ` ``)이 지워졌어요. 카드의 코드를 다시 붙여 넣어요.
- **PR에 충돌이 있대요**: 내 브랜치에서 `git pull origin develop`을 하고 카드 2-4처럼 해결한 뒤 push해요.
- **이슈가 안 닫혀요**: `Closes #번호`는 기본 브랜치(`develop`)에 머지될 때 닫혀요.
- **어떻게 고칠지 모르겠어요**: 조원에게 먼저 물어요. 그래도 막히면 `done/3-8-v1.0` 브랜치의 같은 함수를 GitHub에서 봐요.
