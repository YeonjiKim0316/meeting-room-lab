# 카드 2-6. 첫 오픈소스 PR: 우리 반 명함 벽
> 2일차 6교시 · 예상 시간 25분

## 목표
- 쓰기 권한이 없는 저장소에 Fork → Clone → 브랜치 → 커밋 → PR로 기여해요.
- 내 PR이 자동 검사(CI)를 통과하고 머지되어 웹페이지에 나오는 것을 봐요.

## 시작 전 상태
- 카드 2-1의 내 페이지 주소(`https://내아이디.github.io/github-lesson/`)가 있어요.
- 강사가 채팅에 올린 명함 벽 저장소: `https://github.com/<강사아이디>/class-wall`

## Fork와 협업자의 차이
```mermaid
flowchart LR
  O["원본 class-wall<br/>(강사)"] -- Fork --> F["내 Fork"]
  F -- clone --> L["내 컴퓨터"]
  L -- push --> F
  F -- "Pull Request" --> O
```
쓰기 권한이 없으니 내 Fork에서 작업하고 PR로 요청해요.

## 따라 하기
1. 명함 벽 저장소의 **Fork → Create fork**를 눌러요. 주소가 `github.com/내아이디/class-wall`이면 성공이에요.
2. **내 Fork**를 clone하고 브랜치를 만들어요.
   ```bash
   cd ~/Desktop/git-class
   git clone https://github.com/내아이디/class-wall.git
   cd class-wall
   git switch -c add-card-내아이디
   ```
3. `members/example.json`을 참고해 `members/내아이디.json`을 만들어요. 다른 사람 파일은 건드리지 않아요.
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
4. 커밋하고 내 Fork로 올려요.
   ```bash
   git add members/내아이디.json
   git commit -m "내아이디 명함 추가"
   git push -u origin add-card-내아이디
   ```
5. 내 Fork에서 **Compare & pull request**를 누르고 위쪽을 확인해요.
   - **base repository** `<강사아이디>/class-wall` / **base** `main`
   - **head repository** `내아이디/class-wall` / **compare** `add-card-내아이디`

   ![포크에서 원본으로 보내는 PR: base repository와 head repository](img/11-fork-pr.svg)
6. 제목 `내아이디 명함 추가`로 **Create pull request**를 눌러요.
7. PR 아래 **명함 검사**가 돌아요. 초록 체크면 강사가 머지해요. 빨간 X면 **Details**의 오류를 읽고 고쳐 다시 push해요. 같은 PR에 반영돼요.
8. 머지되고 몇 분 뒤 `https://<강사아이디>.github.io/class-wall/`에서 내 명함을 찾아요.

## Copilot으로 해 보기 (손으로 한 번 끝낸 뒤에)
- Chat에 "이 JSON 파일에 문법 오류가 있는지 봐 줘"라고 묻고, 어느 글자가 문제였는지 찾아 직접 고쳐요.

## 다 됐는지 확인
- 내 PR 주소와 명함 벽의 내 명함 캡처를 채팅에 올려요.

## 막혔을 때
- **명함 검사가 빨간 X예요**: 대부분 JSON 형식이에요. 쉼표(마지막 줄 뒤는 없음), 큰따옴표, `by`와 파일 이름, `page`가 `https://`로 시작하는지 봐요.
- **push하니 `Permission denied` / 403**: 원본을 clone했어요. `git remote -v`로 보고 내 Fork를 다시 clone해요.
- **검사가 "승인 대기"로 멈췄어요**: 처음 기여하는 계정은 강사 승인이 필요해요. 채팅으로 알려 주세요.
- **PR에 다른 사람 파일이 보여요**: **Files changed**에서 확인하고 `git restore 파일`로 되돌려 다시 커밋해요.
- **머지됐는데 명함이 안 보여요**: 배포에 몇 분 걸려요. `Ctrl+F5`로 새로고침해요.
