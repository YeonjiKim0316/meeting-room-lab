# 카드 1-4. VS Code로 받아서 첫 커밋
> 1일차 4교시 · 예상 시간 30분

## 목표
- GitHub의 내 저장소를 VS Code로 받아요(clone).
- 고친 파일을 골라 담고(stage) 기록해요(commit).
- 비밀번호 같은 파일이 커밋되지 않게 `.gitignore`를 써요.

## 시작 전 상태
- GitHub에 `github-lesson` 저장소가 있어요(카드 1-2).
- VS Code에서 GitHub에 로그인했어요(카드 0).

## 세 영역
```mermaid
flowchart LR
  A["작업 폴더<br/>고치는 중인 파일"] -- "+ 버튼" --> B["스테이징<br/>이번에 담을 것"]
  B -- "Commit 버튼" --> C["저장소<br/>커밋이 쌓여요"]
```
커밋은 저장 지점이에요. 하나에는 한 가지 일만 담아요.

| VS Code 버튼 | 터미널 명령 |
|---|---|
| **Clone Repository** | `git clone 주소` |
| 파일 옆 **+** (Stage Changes) | `git add 파일` |
| **Commit** | `git commit -m "메시지"` |
| 파일 옆 **↶** (Discard Changes) | `git restore 파일` |

버튼과 명령은 같은 일을 해요. 오늘은 버튼으로 해요.

## 따라 하기

### 1. 내 저장소 받기
1. VS Code에서 `Ctrl+Shift+P`(macOS `Cmd+Shift+P`)를 누르고 `Git: Clone`을 골라요.
2. **Clone from GitHub**을 누르고 `내아이디/github-lesson`을 골라요.
3. 저장할 곳은 바탕화면의 `git-class` 폴더예요.
4. 다 받으면 **Open**을 눌러요. 아까 웹에서 쓴 README가 보여요.

### 2. 고치고 바뀐 곳 보기
1. `README.md`의 `배운 것` 아래에 `- VS Code로 커밋하기`를 한 줄 쓰고 저장해요(`Ctrl+S`).
2. 왼쪽 **Source Control**(`Ctrl+Shift+G`)을 눌러요. **Changes** 아래에 `README.md`가 있어요.
3. 파일 이름을 누르면 이전(왼쪽)과 지금(오른쪽)이 나란히 보여요.

### 3. 담고 커밋하기
1. 파일 옆 **+**를 눌러요. **Staged Changes**로 옮겨 가요.
2. 메시지 칸에 `배운 것에 커밋 추가`를 쓰고 **Commit**을 눌러요. **Sync Changes** 버튼은 다음 교시에 눌러요.

   ![VS Code 소스 제어 패널: 메시지 칸, Commit, 파일 옆 + 와 되돌리기](img/03-source-control.svg)
3. 아래쪽 **Graph**(커밋 목록)에서 방금 한 커밋을 찾아요.

### 4. 저장 전으로 되돌리기
README의 아무 줄이나 망가뜨리고 저장한 뒤, 파일 옆 **↶**(Discard Changes)를 눌러요. 되돌린 내용은 다시 살릴 수 없어요.

### 5. 비밀 파일 막기
1. 새 파일 `.env`를 만들고 `API_KEY=12345`라고 써서 저장해요. **Changes**에 `.env`가 보이죠? 이대로 커밋하면 비밀번호가 기록에 남아요.
2. `.gitignore` 파일을 열어 맨 아래에 `.env`를 한 줄 써요. 저장하면 **Changes**에서 `.env`가 사라져요.
3. `.gitignore`를 담고 `비밀 파일 막기`로 커밋해요.

## 다 됐는지 확인
- 커밋 두 개가 보이고 `.env`는 보이지 않는 **Source Control** 화면을 채팅에 올려요.

## 막혔을 때
- **`Git: Clone`이 안 보여요**: Git이 설치되지 않았어요. 카드 0의 4번을 해요.
- **저장소 목록이 안 나와요**: 로그인 창이 브라우저에 떠 있는지 봐요. 안 되면 저장소의 초록 **Code** 버튼에서 HTTPS 주소를 복사해 붙여 넣어요.
- **`Make sure you configure your "user.name"…`**: 카드 0의 5번을 해요.
- **Commit을 누르니 창이 떠요**: **+**를 안 누른 거예요. 취소하고 파일을 먼저 담아요.
- **편집기에 `COMMIT_EDITMSG`가 열렸어요**: 메시지를 안 썼어요. 첫 줄에 쓰고 저장한 뒤 탭을 닫아요.
- **`.env`가 계속 보여요**: 이미 커밋한 파일은 `.gitignore`에 적어도 계속 보여요. 강사에게 알려 주세요.
- **진짜 비밀번호를 GitHub에 올렸어요**: 지워도 기록에 남아요. 그 비밀번호를 바로 바꿔요.
