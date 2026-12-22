# 카드 2-1. README를 포트폴리오 사이트로 만들기
> 2일차 1교시 · 예상 시간 20분

## 목표
- 1일차에 쓴 README 내용을 `app.js`에 옮겨 포트폴리오 사이트를 만들어요.
- GitHub Pages로 누구나 볼 수 있는 웹 주소를 만들어요.

## 시작 전 상태
- 카드 1-6에서 `github-lesson`을 clone했고 push가 돼요.

## 파일 세 개가 하는 일
```mermaid
flowchart LR
  R["README.md<br/>1일차에 쓴 소개"] -- "내용 옮기기" --> J["app.js<br/>내용"]
  H["index.html<br/>뼈대"] --> P["포트폴리오 사이트"]
  C["app.css<br/>색"] --> P
  J --> P
```
오늘 고칠 파일은 `app.js`와 `app.css`예요. `index.html`은 그대로 둬요.

## 따라 하기

### 1. 내용 옮기기
1. VS Code로 `github-lesson` 폴더를 열고 `README.md`와 `app.js`를 나란히 봐요.
2. `app.js` 위쪽에서 **따옴표 안의 글자만** 내 것으로 바꿔요. 줄을 늘릴 때는 한 줄을 복사해요.
   ```js
   const profile = {
     name: "길동",
     intro: "천천히, 꾸준히 배우는 중이에요.",
     likes: [
       "산책",
       "커피",
     ],
   ```
   `learned`도 같은 방법으로 바꿔요.
3. `works`와 `github`에서는 주소의 `내아이디`를 내 아이디로 바꿔요. `github`를 바꾸면 내 GitHub 프로필 사진이 나와요.
   ```js
     works: [
       { name: "이 포트폴리오", link: "https://github.com/내아이디/github-lesson" },
     ],
     github: "https://github.com/내아이디",
   ```
   `여기부터는 그대로 둬요` 아래는 고치지 않아요.
4. 탐색기에서 `index.html`을 더블클릭해 브라우저로 확인해요. 사진이 나오는지, `만든 것`을 누르면 내 저장소가 열리는지 봐요. **밝게 / 어둡게** 버튼도 눌러 봐요.

### 2. 색 바꾸기
`app.css` 위쪽의 `--main-color`를 `navy`처럼 좋아하는 색 이름으로 바꾸고 새로고침해요.

### 3. 올리기 전에 읽어 보기
사이트는 누구나 볼 수 있어요. 한 번 올린 내용은 지워도 커밋 기록에 남아요.
- [ ] 전화번호, 집 주소, 생년월일이 없어요.
- [ ] 회사 정보와 고객 정보가 없어요.

```bash
cd ~/Desktop/git-class/github-lesson
git add app.js app.css
git commit -m "포트폴리오에 내 소개 넣기"
git push
```

### 4. 공개하기
1. 저장소 **Settings → Pages**로 가요.
2. **Source**는 **Deploy from a branch**, **Branch**는 `main` / `/ (root)`로 고르고 **Save**를 눌러요.
3. 1~2분 뒤 새로고침하면 **Your site is live at** 주소가 나와요.
   ```text
   https://내아이디.github.io/github-lesson/
   ```

   ![저장소 설정의 Pages: Deploy from a branch, main, root, Save](img/05-pages.svg)
4. 저장소 **About**의 톱니바퀴에서 **Use your GitHub Pages website**를 체크해요.

3일차에는 테스트를 통과해야만 공개되도록 바꿔요.

## 다 됐는지 확인
- 내 포트폴리오 주소를 채팅에 올려요. 오늘 6교시 "우리 반 명함 벽"에서도 써요.

## 막혔을 때
- **화면에 내용이 하나도 안 나와요**: `app.js`에서 따옴표나 쉼표가 지워졌어요. VS Code의 빨간 밑줄을 보고, 모르겠으면 `git restore app.js`로 처음부터 다시 해요.
- **사진이 깨져요**: `github` 주소의 아이디가 맞는지 봐요.
- **`not a git repository`가 나와요**: 다른 폴더에 있어요. `cd ~/Desktop/git-class/github-lesson`을 먼저 쳐요.
- **404가 나와요**: 배포에 1~2분 걸려요. **Actions** 탭에서 `pages build and deployment`가 초록색인지 보고 새로고침해요.
- **Branch 고르는 칸이 없어요**: Source가 **GitHub Actions**예요. **Deploy from a branch**로 바꿔요.
- **예전 내용이 보여요**: `Ctrl+F5`(macOS `Cmd+Shift+R`)로 새로고침해요.
- **Pages가 안 켜져요**: 비공개 저장소는 안 돼요. **Settings → General** 맨 아래에서 공개로 바꿔요.
