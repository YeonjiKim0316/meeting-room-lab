# 카드 1-4. init → add → commit → log
> 1일차 4교시 · 예상 시간 20분

## 목표
- 내 컴퓨터의 폴더를 Git 저장소로 만들어요.
- 파일이 작업 디렉터리 → 스테이징 → 저장소로 옮겨 가는 흐름을 손으로 해 봐요.
- 커밋 기록을 `git log`로 확인해요.

## 시작 전 상태
- 카드 0에서 `git --version`이 나오고 `user.name`, `user.email`을 설정했어요.

> 1일차에는 AI 없이 직접 쳐요. 손이 기억해야 2일차에 AI가 준 명령을 판단할 수 있어요.

## 세 영역
```mermaid
flowchart LR
  A["작업 디렉터리<br/>고치는 중인 파일"] -- "git add" --> B["스테이징<br/>이번에 담을 것"]
  B -- "git commit" --> C["저장소<br/>커밋이 쌓여요"]
```
커밋 하나에는 한 가지 일만 담아요.

## 따라 하기
1. 수업 폴더 안에 연습 폴더를 만들고 들어가요. 오늘부터 Windows는 **Git Bash**(VS Code 터미널은 **+** 옆 화살표 → **Git Bash**), macOS는 **터미널**을 써요.
   ```bash
   cd ~/Desktop/git-class
   mkdir git-practice
   cd git-practice
   git init
   ```
   `Initialized empty Git repository ...` 가 나오면 성공이에요.
2. 파일을 만들고 상태를 봐요.
   ```bash
   echo "# 나의 첫 Git 연습" > hello.md
   git status
   ```
   `Untracked files:` 아래 빨간 `hello.md`가 보여요. 아직 작업 디렉터리에만 있다는 뜻이에요.
3. 스테이징에 담아요.
   ```bash
   git add hello.md
   git status
   ```
   `Changes to be committed:` 아래 초록색으로 바뀌었어요.

   ![git status 결과: add 전에는 빨간색, add 뒤에는 초록색](img/02-git-status.svg)
4. 커밋해요.
   ```bash
   git commit -m "hello.md 추가"
   ```
5. 파일을 고치고 바뀐 곳을 봐요.
   ```bash
   echo "오늘 Git을 처음 배웠다." >> hello.md
   git diff
   ```
   `+`로 시작하는 줄이 새로 생긴 줄이에요.
6. 담고, 커밋하고, 기록을 봐요.
   ```bash
   git add hello.md
   git commit -m "오늘 배운 점 한 줄 추가"
   git log --oneline
   ```
7. 파일을 하나 더 만들어 세 번째 커밋까지 해요. 메시지는 "무엇을 했는지"가 보이게 써요.

## 다 됐는지 확인
- `git log --oneline` 결과 3줄을 채팅에 올려요.

## 막혔을 때
- **`fatal: not a git repository`**: `git init`한 폴더 밖이에요. `cd ~/Desktop/git-class/git-practice` 해요.
- **`cd`에서 `No such file or directory`**: `git-class` 폴더가 없으면 카드 1-3의 3번부터 해요. 바탕화면이 OneDrive 안에 있을 수 있어요. `cd ~/OneDrive/Desktop`이나 `cd ~/OneDrive/"바탕 화면"`을 해 봐요. 되는 경로를 적어 두고, 다음 카드의 `~/Desktop` 자리에도 그 경로를 써요.
- **`Author identity unknown`**: 카드 0의 `user.name`, `user.email`을 다시 설정해요.
- **`git log` 화면에서 못 나가요**: `q`를 눌러요.
- **`nothing added to commit`**: `git add`를 빼먹었어요.
- **`LF will be replaced by CRLF` 경고**: 줄바꿈 안내예요. 무시해도 돼요.
- **`Binary files differ`가 나와요**: PowerShell로 만든 파일이에요. Git Bash에서 다시 만들어요.
- **편집기가 열렸어요**: 메시지를 쓰고 저장한 뒤 탭을 닫아요. 다음부터 `-m "메시지"`를 붙여요.
