# 카드 1-7. README를 포트폴리오 사이트로 만들기
> 1일차 7교시 · 예상 시간 30분

## 목표
- README에 쓴 자기소개를 Copilot과 함께 포트폴리오 사이트로 옮겨요.
- GitHub Pages로 누구나 볼 수 있는 웹 주소를 만들어요.

## 시작 전 상태
- `github-lesson`에 자기소개가 있고 **Sync Changes**가 돼요.

## 파일 세 개가 하는 일
```mermaid
flowchart LR
  R["README.md<br/>내 자기소개"] -- "Copilot이 옮기기" --> J["app.js<br/>내용"]
  H["index.html<br/>뼈대"] --> P["포트폴리오 사이트"]
  C["app.css<br/>색"] --> P
  J --> P
```

## 따라 하기

### 1. Copilot에게 옮겨 달라고 하기
1. VS Code로 `github-lesson` 폴더를 열어요.
2. Copilot Chat을 열고 모드를 **Agent**로 골라요. **Ask**는 답만 하고, **Agent**는 파일을 고쳐 줘요.
3. `내아이디`를 바꿔서 보내요.
   ```text
   README.md의 자기소개를 app.js의 profile에 옮겨 줘.
   - 따옴표 안의 글자만 바꾸고, 목록은 필요한 만큼 늘려.
   - 주소의 "내아이디"는 모두 내 GitHub 아이디인 ○○○로 바꿔.
   - "여기부터는 그대로 둬요" 아래와 다른 파일은 고치지 마.
   - 명령은 실행하지 마.
   ```
4. 바뀐 줄을 읽고 맞으면 **Keep**을 눌러요. 틀린 글자는 직접 고쳐요.

### 2. 내 컴퓨터에서 보기
탐색기에서 `index.html`을 더블클릭해요.
- [ ] 내 이름과 프로필 사진이 나와요.
- [ ] `만든 것`을 누르면 내 저장소가 열려요.

### 3. 올리기 전에 읽어 보기
사이트는 누구나 볼 수 있어요. 한 번 올린 내용은 지워도 커밋 기록에 남아요.
- [ ] 전화번호, 집 주소, 생년월일이 없어요.
- [ ] 회사 정보와 고객 정보가 없어요.

`app.js`를 담고 `포트폴리오에 내 소개 넣기`로 커밋한 뒤 **Sync Changes**를 눌러요.

### 4. 공개하기
1. 저장소 **Settings → Pages**로 가요.
2. **Source**는 **Deploy from a branch**, **Branch**는 `main` / `/ (root)`로 고르고 **Save**를 눌러요.
3. 1~2분 뒤 새로고침하면 **Your site is live at** 주소가 나와요.
   ```text
   https://내아이디.github.io/github-lesson/
   ```

   ![저장소 설정의 Pages: Deploy from a branch, main, root, Save](img/05-pages.svg)
4. 저장소 **About**의 톱니바퀴에서 **Use your GitHub Pages website**를 체크해요.

## 다 됐는지 확인
- 내 포트폴리오 주소를 채팅에 올려요. 2일차 "우리 반 명함 벽"에서도 써요.

## 막혔을 때
- **Agent가 안 보이거나 사용량을 다 썼대요**: `app.js` 위쪽의 따옴표 안을 직접 바꿔요. 줄을 늘릴 때는 한 줄을 복사해요.
- **화면에 내용이 하나도 안 나와요**: 따옴표나 쉼표가 지워졌어요. `app.js` 옆 **↶**(Discard Changes)로 되돌리고 다시 해요.
- **사진이 깨져요**: `github` 주소의 아이디가 맞는지 봐요.
- **404가 나와요**: 배포에 1~2분 걸려요. **Actions** 탭에서 `pages build and deployment`가 초록색인지 보고 새로고침해요.
- **예전 내용이 보여요**: `Ctrl+F5`(macOS `Cmd+Shift+R`)로 새로고침해요.
- **Pages가 안 켜져요**: 비공개 저장소는 안 돼요. **Settings → General** 맨 아래에서 공개로 바꿔요.
