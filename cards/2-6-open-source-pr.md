# 카드 2-6. 첫 오픈소스 PR: 우리 반 명함 벽
> 2일차 6교시 · 예상 시간 20분

## 목표
- 쓰기 권한이 없는 저장소에 PR을 보내요.
- 내 명함이 자동 검사를 통과하고 웹페이지에 나오는 것을 봐요.

## 시작 전 상태
- 내 포트폴리오 주소가 있어요(카드 1-7).
- 강사가 채팅에 올린 명함 벽 저장소: `https://github.com/<강사아이디>/class-wall`

## Fork
내 것이 아닌 저장소에는 바로 쓸 수 없어요. 내 계정에 복사본(**Fork**)을 만들어 고치고, 원본에 PR로 요청해요.
```mermaid
flowchart LR
  O["원본 class-wall<br/>(강사)"] -- Fork --> F["내 복사본"]
  F -- "Pull Request" --> O
```

## 따라 하기

이번에는 내려받지 않고 GitHub 화면에서만 해요.

### 1. 명함 파일 만들기
1. 명함 벽 저장소의 `members` 폴더로 들어가 **Add file → Create new file**을 눌러요.
2. Fork가 필요하다는 안내가 나오면 **Fork this repository**를 눌러요.
3. 파일 이름은 `내아이디.json`이에요.
4. 아래를 붙여 넣고 내 것으로 바꿔요.
   ```json
   {
     "name": "홍길동",
     "emoji": "🐣",
     "message": "Git 처음 배워요. 잘 부탁드려요!",
     "page": "https://내아이디.github.io/github-lesson/",
     "by": "내아이디"
   }
   ```
   `by`는 파일 이름과 같은 아이디, `message`는 60자 이내예요.

### 2. PR 보내기
1. **Commit changes...**(또는 **Propose new file**)를 누르고 메시지에 `내아이디 명함 추가`를 써서 **Propose changes**를 눌러요.
2. **Create pull request**를 눌러요. 왼쪽이 강사의 `class-wall`의 `main`, 오른쪽이 내 복사본이에요.

   ![포크에서 원본으로 보내는 PR: base repository와 head repository](img/11-fork-pr.svg)
3. 제목을 확인하고 **Create pull request**를 한 번 더 눌러요.

### 3. 검사 결과 보기
PR 아래에서 **명함 검사**가 돌아요. 초록 체크면 강사가 머지해요. 빨간 X면 **Details**를 읽고 고쳐요.
- 고칠 때는 PR의 **Files changed**에서 파일 옆 **⋯ → Edit file**을 눌러요. 같은 PR에 반영돼요.

### 4. 명함 벽 구경하기
머지되고 몇 분 뒤 `https://<강사아이디>.github.io/class-wall/`에서 내 명함을 찾고, 다른 사람의 포트폴리오도 구경해요.

## 다 됐는지 확인
- 내 PR 주소와 명함 벽의 내 명함 캡처를 채팅에 올려요.

## 막혔을 때
- **명함 검사가 빨간 X예요**: 쉼표(마지막 줄 뒤에는 없어요), 큰따옴표, `by`와 파일 이름, `https://`를 봐요. Copilot Chat에 붙여 넣고 "문법 오류를 찾아 줘"라고 물어도 돼요.
- **검사가 승인 대기로 멈췄어요**: 처음 기여하는 계정은 강사 승인이 필요해요. 채팅으로 알려 주세요.
- **파일이 `members` 폴더 밖에 생겼어요**: PR을 닫고 `members` 폴더 안에서 다시 만들어요.
- **머지됐는데 명함이 안 보여요**: 몇 분 기다렸다가 `Ctrl+F5`로 새로고침해요.
