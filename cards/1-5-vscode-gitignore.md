# 카드 1-5. VS Code 커밋과 .gitignore
> 1일차 5교시 · 예상 시간 20분

## 목표
- 카드 1-4에서 명령어로 한 일을 VS Code 화면으로 해요.
- 변경 내용을 비교하고, 필요 없는 변경은 되돌려요.
- 비밀번호 같은 파일이 커밋되지 않게 `.gitignore`를 써요.

## 시작 전 상태
- 카드 1-4의 `git-practice` 폴더에 커밋이 3개 있어요.

## VS Code 버튼과 명령
```mermaid
flowchart TD
  W["고친 파일<br/>(Changes)"] -- "+ Stage = git add" --> S["스테이징<br/>(Staged Changes)"]
  S -- "Commit = git commit" --> R["저장소 기록"]
  W -- "↶ Discard = git restore" --> X["고치기 전으로"]
  G[".gitignore에 적은 파일"] -. "목록에 안 보여요" .-> W
```

## 따라 하기
1. VS Code에서 **File → Open Folder**로 `git-practice`를 열어요.
2. 왼쪽 **Source Control** 아이콘(`Ctrl+Shift+G`)을 눌러요.
3. `hello.md`에 한 줄을 더 쓰고 저장해요. **Changes** 아래에 `M`(Modified)과 함께 나와요.
4. 파일 이름을 누르면 이전(왼쪽)과 지금(오른쪽)이 나란히 보여요. `git diff`와 같아요.
5. 파일 옆 **+**(Stage Changes)를 눌러요. `git add`와 같아요.
6. 위쪽 메시지 칸에 메시지를 쓰고 **Commit**을 눌러요.

   ![VS Code 소스 제어 패널: 메시지 칸, Commit, 파일 옆 + 와 되돌리기](img/03-source-control.svg)
7. 아무 줄이나 망가뜨리고 저장한 뒤, 파일 옆 **↶**(Discard Changes)로 되돌려 봐요. 되돌린 내용은 살릴 수 없어요.
8. `.env` 파일을 만들고 `API_KEY=12345`라고 써서 저장해요. Changes에 `.env`가 보이죠? 이대로 커밋하면 비밀번호가 기록에 남아요.
9. `.gitignore` 파일을 만들고 아래처럼 써서 저장해요.
   ```text
   .env
   *.log
   ```
   Changes에서 `.env`가 사라져요. 터미널에서 어느 규칙에 걸렸는지도 확인해요.
   ```bash
   git status
   git check-ignore -v .env
   ```
10. `.gitignore`를 커밋해요. 메시지 예: `.gitignore 추가`

## 다 됐는지 확인
- Source Control 패널에 `.env`가 보이지 않는 화면을 캡처해 채팅에 올려요.

## 막혔을 때
- **"The folder currently open doesn't have a git repository"**: `git-practice`가 아닌 위 폴더를 열었어요. 다시 열어요.
- **Stage 없이 Commit하니 창이 떠요**: 모든 변경을 담아 커밋할지 묻는 거예요. 모르겠으면 취소하고 **+**로 담아요.
- **`.gitignore`에 적었는데 계속 보여요**: 이미 커밋한 파일은 무시되지 않아요. `git rm --cached .env`로 추적만 풀고 커밋해요.
- **`.env`를 이미 GitHub에 올렸어요**: 기록에서 다시 볼 수 있어요. 그 키는 폐기하고 새로 발급받아요.
- **macOS**: `Ctrl` 대신 `Cmd`예요.
