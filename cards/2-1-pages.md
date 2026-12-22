# 카드 2-1. GitHub Pages로 내 페이지 공개하기
> 2일차 1교시 · 예상 시간 20분

## 목표
- `index.html`을 내 소개로 고쳐요.
- GitHub Pages로 누구나 볼 수 있는 웹 주소를 만들어요.

## 시작 전 상태
- 카드 1-6에서 `github-lesson`을 clone했고 push가 돼요.

## 한눈에 보기
```mermaid
flowchart TD
  A["index.html 고치기"] --> B["commit · push"] --> C["Settings → Pages<br/>main / (root)"] --> D["1~2분 기다리기"] --> E["내아이디.github.io/<br/>github-lesson"]
```

## 따라 하기
1. VS Code로 `github-lesson`을 열고 `index.html`을 열어요.
2. `○○○`을 내 이름으로, 한 줄 소개와 좋아하는 것, GitHub 프로필 주소를 내 내용으로 바꿔요.
3. 탐색기에서 `index.html`을 더블클릭해 브라우저로 확인해요.
4. 커밋하고 올려요.
   ```bash
   cd ~/Desktop/github-lesson
   git add index.html
   git commit -m "자기소개 페이지 내용 채우기"
   git push
   ```
5. 저장소 **Settings → Pages**로 가요.
6. **Source**는 **Deploy from a branch**, **Branch**는 `main` / `/ (root)`로 고르고 **Save**를 눌러요.
7. 1~2분 뒤 새로고침하면 **Your site is live at** 주소가 나와요.
   ```text
   https://내아이디.github.io/github-lesson/
   ```

   ![저장소 설정의 Pages: Deploy from a branch, main, root, Save](img/05-pages.svg)
8. 저장소 **About**의 톱니바퀴에서 **Use your GitHub Pages website**를 체크해요.
9. `style.css`의 색을 하나 바꿔 다시 push해요. 1~2분 뒤 반영돼요.

## 다 됐는지 확인
- 내 페이지 주소를 채팅에 올려요. 오늘 6교시 "우리 반 명함 벽"에서도 써요.

## 막혔을 때
- **`not a git repository`가 나와요**: 다른 폴더에 있어요. `cd ~/Desktop/github-lesson`을 먼저 쳐요.
- **404가 나와요**: 배포에 1~2분 걸려요. **Actions** 탭에서 `pages build and deployment`가 초록색인지 보고 새로고침해요.
- **Branch 고르는 칸이 없어요**: Source가 **GitHub Actions**예요. **Deploy from a branch**로 바꿔요.
- **예전 내용이 보여요**: `Ctrl+F5`(macOS `Cmd+Shift+R`)로 새로고침해요.
- **글자가 깨져요**: `index.html` 맨 위 `<meta charset="UTF-8">`을 지우지 않았는지 봐요.
- **Pages가 안 켜져요**: 비공개 저장소는 안 돼요. **Settings → General** 맨 아래에서 공개로 바꿔요.
