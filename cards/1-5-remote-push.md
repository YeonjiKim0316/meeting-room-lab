# 카드 1-5. GitHub에 올리고 받기
> 1일차 5교시 · 예상 시간 25분

## 목표
- 내 컴퓨터의 커밋을 GitHub에 올려요(push).
- 웹에서 고친 내용을 받아 와요(fetch, pull).
- 내 컴퓨터에만 있는 폴더를 GitHub에 연결해요.

## 시작 전 상태
- 카드 1-4에서 `github-lesson`에 커밋을 두 개 했어요.
- 카드 1-3에서 만든 `git-practice` 폴더가 있어요.

## 네 가지 방향
```mermaid
flowchart LR
  R["GitHub 저장소"] -- "clone (처음 복사)" --> L["내 컴퓨터"]
  L -- push --> R
  R -- "fetch (소식만 확인)" --> L
  R -- "pull (fetch + 합치기)" --> L
```
`origin`은 GitHub 저장소 주소에 붙인 **별명**이에요. clone하면 저절로 붙고, C에서는 직접 붙여요.

## 따라 하기

### A. 버튼으로 올리기
1. VS Code의 `github-lesson`에서 **Source Control → Sync Changes**를 눌러요. **Sync**는 받기(pull)와 올리기(push)를 차례로 해요.
2. 로그인 창이 뜨면 **Sign in with your browser**로 허용해요.

   ![처음 push할 때 뜨는 GitHub 로그인 창](img/04-credential.svg)
3. GitHub 페이지를 새로고침하면 커밋 두 개가 보여요.

### B. 웹에서 고친 것 받아 오기
1. GitHub 웹에서 `README.md`를 연필(**Edit**)로 한 줄 고치고 **Commit changes**를 눌러요.
2. VS Code에서 **Terminal → New Terminal**을 열고 상태를 봐요.
   ```bash
   git status
   ```
   웹에서 고쳤는데도 `Your branch is up to date`예요. Git은 물어보기 전에는 GitHub 소식을 몰라요.
3. 소식을 가져오고 다시 봐요.
   ```bash
   git fetch
   git status
   git pull
   ```
   `fetch` 뒤에는 `behind`가 나오고, `pull`하면 웹에서 고친 줄이 들어와요.

다음부터는 **Sync Changes** 버튼 하나로 해요.

### C. 내 폴더를 GitHub에 새로 연결하기
1. VS Code에서 **File → Open Folder**로 `git-class` 안의 `git-practice`를 열어요.
2. **Source Control → Initialize Repository**를 눌러요. 이제 이 폴더도 Git 저장소예요.
3. `hello.md`를 **+**로 담고 `hello.md 추가`로 커밋해요. **Publish Branch**는 누르지 않아요. 이번에는 직접 연결해요.
4. GitHub에서 **+ → New repository**를 눌러 이름을 `git-practice`로, **README는 추가하지 않고** 만들어요.
5. VS Code 터미널에서 연결하고 올려요.
   ```bash
   git remote add origin https://github.com/내아이디/git-practice.git
   git push -u origin main
   ```
   `-u`는 내 컴퓨터의 `main`과 GitHub의 `main`을 짝으로 기억시켜요. 다음부터는 `git push`만 쓰면 돼요.

## 다 됐는지 확인
- `git-practice` 저장소 주소와 `github-lesson`의 **Commits** 화면 캡처를 채팅에 올려요.

## 막혔을 때
- **로그인 창이 안 떠요(`Authentication failed`)**: Windows는 **자격 증명 관리자 → Windows 자격 증명**의 `git:https://github.com`을, macOS는 **키체인 접근**의 `github.com`을 지우고 다시 해요.
- **`! [rejected] … (fetch first)`**: `git pull` 후 다시 push해요.
- **`remote origin already exists`**: 이미 연결됐어요. `git remote -v`로 확인해요.
- **`src refspec main does not match any`**: 커밋이 없거나 브랜치가 `master`예요. `master`면 `git branch -M main` 후 push해요.
- **Initialize Repository가 안 보여요**: 다른 폴더를 열었어요. `git-practice`를 열었는지 봐요.
