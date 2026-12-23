# 카드 1-3. 터미널과 친해지기
> 1일차 3교시 · 예상 시간 20분

## 목표
- 지금 어느 폴더에 있는지 알고, 다른 폴더로 옮겨 가요.
- 폴더와 파일을 명령으로 만들고 읽어요.

## 시작 전 상태
- Git과 VS Code를 설치했어요(카드 0).

## 한눈에 보기
터미널은 글자로 하는 파일 탐색기예요.

| 탐색기에서 하는 일 | 명령 |
|---|---|
| 지금 폴더 보기 | `pwd` |
| 안에 있는 것 보기 | `ls` |
| 폴더로 들어가기 | `cd 폴더이름` |
| 위 폴더로 나가기 | `cd ..` |
| 새 폴더 만들기 | `mkdir 폴더이름` |

## 따라 하기

### 1. 터미널 열기
Windows는 시작 메뉴에서 **Git Bash**, macOS는 **터미널**을 열어요. 수업에서는 계속 이 창을 써요.

### 2. 지금 위치 보기
```bash
pwd
ls
```
`/c/Users/내이름`처럼 나와요. `~`는 이 위치를 줄여 쓴 것이에요.

### 3. 수업 폴더 만들기
4일 동안 모든 실습을 바탕화면의 `git-class` 폴더 안에서 해요.
```bash
cd ~/Desktop
mkdir git-class
cd git-class
mkdir git-practice
cd git-practice
pwd
```
바탕화면에 `git-class` 폴더가 생겼는지 눈으로도 봐요. `git-practice` 폴더는 5교시부터 다시 써요.

### 4. 파일 만들고 읽기
```bash
echo "안녕, 터미널" > hello.md
ls
cat hello.md
echo "두 번째 줄" >> hello.md
cat hello.md
```
`>`는 새로 쓰고, `>>`는 뒤에 이어 써요.

### 5. 편하게 쓰기
1. `cd ..`로 나간 뒤 `cd git`까지 치고 `Tab`을 눌러요. 이름이 저절로 채워져요.
2. `↑`를 눌러요. 방금 친 명령이 다시 나와요.
3. `cat`만 치고 Enter를 눌러 봐요. 멈춘 것 같으면 `Ctrl+C`로 빠져나와요.

### 6. VS Code로 열기
```bash
cd ~/Desktop/git-class/git-practice
code .
```

## 다 됐는지 확인
- `pwd`와 `cat hello.md` 결과가 보이는 캡처를 채팅에 올려요.

## 막혔을 때
- **`cd ~/Desktop`에서 `No such file or directory`**: 바탕화면이 OneDrive 안에 있을 수 있어요. `cd ~/OneDrive/Desktop`이나 `cd ~/OneDrive/"바탕 화면"`을 해 봐요. 되는 경로를 적어 두고 다음 카드의 `~/Desktop` 자리에도 써요.
- **폴더 이름에 빈칸이 있어요**: 따옴표로 감싸요. `cd "내 폴더"`
- **붙여넣기가 안 돼요**: Git Bash는 마우스 오른쪽 클릭 → **Paste**나 `Shift+Insert`예요.
- **`code`를 찾을 수 없대요**: 터미널을 닫았다가 다시 열어요. 안 되면 VS Code에서 **File → Open Folder**로 열어요.
