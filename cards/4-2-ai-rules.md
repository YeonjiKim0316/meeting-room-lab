# 카드 4-2. AI에게 규칙 알려 주기
> 4일차 2교시 · 예상 시간 20분 · 짝 활동

## 목표
- 사람이 할 일과 AI가 할 일을 나눠요.
- `AGENTS.md`에 우리 저장소의 규칙을 적고, 답이 어떻게 달라지는지 봐요.

## 시작 전 상태
- `develop`에 v1.0.1 내용이 있어요(카드 4-1).
- VS Code에서 `team-portfolio` **폴더**를 열고 Copilot에 로그인했어요.

## AI와 일하는 순서
```mermaid
flowchart LR
  I["이슈: 명세<br/>사람"] --> T["테스트<br/>AI가 쓰고 사람이 확인"] --> C["구현<br/>AI가 쓰고 사람이 확인"] --> G["자동 검사<br/>Actions"] --> V["AI 리뷰"] --> M["승인과 머지<br/>사람"]
```

| AI가 자주 하는 실수 | 오늘 막는 방법 |
|---|---|
| 그럴듯하지만 틀린 코드 | 테스트를 먼저 만들어요 |
| 부탁하지 않은 파일까지 고침 | 바뀐 줄을 읽고 커밋은 사람이 해요 |
| 우리 팀 규칙을 모름 | `AGENTS.md`에 적어 둬요 |

## 따라 하기

### 1. 짝 A: 규칙 없이 물어보기
Copilot Chat(**Ask**)에 물어요.
```text
조원 이름으로 찾는 기능을 만들고 싶어. 어떤 순서로 작업하면 좋을지 다섯 줄로 알려 줘. 코드는 쓰지 마.
```

### 2. 규칙 쓰기
짝과 함께 저장소 맨 위에 `AGENTS.md`를 만들어요. 아래를 붙여 넣고 **우리 조 규칙**을 두 줄 채워요. `promises` 폴더에 쓴 약속에서 골라도 돼요.
```markdown
# AI와 일하는 규칙

## 프로젝트
- 조원 소개를 모은 조 포트폴리오예요. HTML, CSS, JavaScript만 쓰고 외부 패키지를 추가하지 않아요.
- 뼈대는 `index.html`, 색은 `app.css`, 내용과 함수는 `app.js`에 둬요.
- 테스트는 `test/`에 두고 `npm test`로 돌려요.

## 일하는 순서
1. 이슈의 예시표를 먼저 읽고, 빠진 경우가 있으면 물어봐요.
2. 예시표의 줄마다 테스트를 먼저 만들어요. 이때 `app.js`는 고치지 않아요.
3. 테스트를 통과할 만큼만 구현해요.
4. 통과시키려고 테스트를 지우거나 바꾸지 않아요.

## 하지 않는 것
- 이슈와 관계없는 파일은 고치지 않아요.
- commit, push, 머지는 사람이 해요.
- 전화번호, 메일 주소, 회사 정보를 넣지 않아요.

## 우리 조 규칙
-
-
```

### 3. 짝 B: 같은 질문 다시 하기
파일을 저장하고 **새 채팅**에서 1번 질문을 그대로 해요. 테스트를 먼저 만들자는 말이 나오는지, 답이 어떻게 달라졌는지 비교해요.

### 4. 조에서 하나로 합치기
조원들의 규칙에서 좋은 것을 골라 대표 1명이 PR을 올려요. 기능 명세 템플릿도 함께 옮겨요.
```bash
git switch develop
git pull
git switch -c feature/ai-rules
mkdir -p .github
git mv starter/.github/ISSUE_TEMPLATE .github/ISSUE_TEMPLATE
git add AGENTS.md
git commit -m "AI 규칙과 기능 명세 템플릿 추가"
git push -u origin feature/ai-rules
```
승인하고 `develop`에 머지해요. 다른 조원은 내 `AGENTS.md`를 지우고 받아요.
```bash
rm AGENTS.md
git switch develop
git pull
```

## 다 됐는지 확인
- 규칙을 넣기 전과 후의 답변에서 달라진 점 한 줄을 채팅에 올려요.

## 막혔을 때
- **답이 똑같아요**: 폴더를 연 것인지, 파일 이름이 정확히 `AGENTS.md`인지 보고 새 채팅에서 물어요.
- **`untracked working tree files would be overwritten`**: 내 `AGENTS.md`가 남아 있어요. 지우고 다시 `git pull`해요.
- **사용량을 다 썼대요**: 짝 화면을 같이 봐요.

회사 코드, 고객 정보, 비밀번호는 AI에게 넣지 않아요.
