# 카드 1-6. 원격 연결과 push
> 1일차 6교시 · 예상 시간 25분

## 목표
- GitHub의 내 저장소를 컴퓨터로 가져와(clone) 고치고 올려요(push).
- 웹에서 고친 내용을 받아와요(pull).
- 로컬 저장소를 GitHub에 새로 연결해요.

## 시작 전 상태
- GitHub에 `github-lesson`(카드 1-2)이, 내 컴퓨터에 `git-practice`(카드 1-4)가 있어요.

## 네 가지 명령의 방향
```mermaid
flowchart LR
  R["GitHub 저장소"] -- "clone (처음 복사)" --> L["내 컴퓨터"]
  L -- push --> R
  R -- "fetch (소식만 확인)" --> L
  R -- "pull (fetch + 합치기)" --> L
```

`origin`은 GitHub 저장소 주소에 붙인 **별명**이에요. 긴 주소 대신 써요. clone하면 저절로 붙고, C에서는 직접 붙여요.

## 따라 하기

### A. GitHub 저장소를 내 컴퓨터로 가져오기
1. `github-lesson` 페이지의 초록색 **Code** → **HTTPS** 탭 주소를 복사해요.

   ![저장소의 초록 Code 버튼과 HTTPS 주소 복사](img/04-code-https.svg)
2. `git-practice` 바깥(`git-class` 폴더)에서 clone해요. 카드 1-2의 웹 커밋이 보여요.
   ```bash
   cd ~/Desktop/git-class
   git clone https://github.com/내아이디/github-lesson.git
   cd github-lesson
   git log --oneline
   ```
3. `README.md`의 `배운 것` 아래에 `- git clone과 push`를 한 줄 더하고 저장한 뒤, 커밋해 올려요. 처음 push하면 뜨는 로그인 창에서 **Sign in with your browser**로 승인해요.
   ```bash
   git add README.md
   git commit -m "README에 오늘 배운 것 추가"
   git push
   ```

   ![처음 push할 때 뜨는 GitHub 로그인 창](img/04-credential.svg)
4. GitHub 페이지를 새로고침하면 방금 커밋이 보여요.

### B. 웹에서 고친 것을 받아오기
5. GitHub 웹에서 `README.md`를 연필(**Edit**)로 한 줄 고치고 **Commit changes**를 눌러요.
6. 상태를 봐요. 웹에서 고쳤는데도 `Your branch is up to date`예요. Git은 물어보기 전엔 GitHub 소식을 몰라요.
   ```bash
   git status
   ```
7. 소식을 가져오고 다시 봐요. `fetch` 뒤 `behind 1`이 나오고, `pull`하면 웹에서 고친 줄이 들어와요.
   ```bash
   git fetch
   git status
   git pull
   ```

### C. 로컬 저장소를 GitHub에 새로 연결하기
8. **+ → New repository**에서 이름을 `git-practice`로, **README는 추가하지 않고** 만들어요.
9. `git-practice` 폴더에서 연결하고 올려요. `-u`는 이 폴더의 main과 GitHub의 main을 짝으로 기억시켜서, 다음부터 `git push`만 쓰면 돼요.
   ```bash
   cd ~/Desktop/git-class/git-practice
   git remote add origin https://github.com/내아이디/git-practice.git
   git push -u origin main
   ```

## 다 됐는지 확인
- `git-practice` 저장소 주소와 `github-lesson`의 **Commits** 화면 캡처를 채팅에 올려요.

## 막혔을 때
- **`Authentication failed`에 로그인 창이 안 떠요**: Windows는 **자격 증명 관리자 → Windows 자격 증명**의 `git:https://github.com`을, macOS는 **키체인 접근**의 `github.com`을 지우고 다시 push해요.
- **`! [rejected] ... (fetch first)`**: `git pull` 후 다시 push해요.
- **`remote origin already exists`**: 이미 연결됐어요. `git remote -v`로 확인해요.
- **`src refspec main does not match any`**: 커밋이 없거나 브랜치가 `master`예요. `master`면 `git branch -M main` 후 push해요.
- **잔디가 안 생겨요**: 카드 0의 잔디 항목을 확인해요.
- **clone한 폴더 안에서 또 clone했어요**: 바깥으로 나와 다시 해요.
