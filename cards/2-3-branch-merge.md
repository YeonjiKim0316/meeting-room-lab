# 카드 2-3. 기능 브랜치와 merge
> 2일차 3교시 · 예상 시간 25분

## 목표
- 브랜치를 만들고 오가며(switch) 따로 작업해요.
- 작업이 끝난 브랜치를 main에 합쳐요(merge).
- 커밋 기록을 그래프로 봐요.

## 시작 전 상태
- `github-lesson`에서 `git status`가 깨끗해요(`nothing to commit`).

## 오늘부터 Copilot과 함께 (처음 한 번만)
이제부터 **먼저 손으로 한 번, 그다음 Copilot으로 한 번** 해요.

1. VS Code의 Copilot 아이콘 → **Sign in**으로 로그인해요. 구독이 없으면 무료 플랜이에요.
2. `Ctrl+Alt+I`(macOS `Ctrl+Cmd+I`)로 **Chat**을 열고 모드는 **Ask**를 골라요.

   ![VS Code Copilot Chat: Ask 모드와 질문 칸](img/08-copilot-chat.svg)
3. 알려 준 명령은 뜻을 알고 나서 직접 쳐요. 회사 코드, 고객 정보, 비밀번호는 넣지 않아요. 무료 플랜은 사용량이 정해져 있고, Copilot이 막혀 있어도 수업은 따라올 수 있어요.

## 브랜치와 HEAD
브랜치는 커밋에 붙인 **이름표**이고, HEAD는 지금 보고 있는 이름표예요. `git switch`는 HEAD를 옮겨요.

```mermaid
gitGraph
  commit
  commit
  branch feature/hobby
  commit id: "항목 추가"
  checkout main
  commit id: "README 한 줄"
  merge feature/hobby
```

## 따라 하기
1. 새 브랜치를 만들어 옮겨 가요.
   ```bash
   cd ~/Desktop/git-class/github-lesson
   git switch main
   git pull
   git branch
   git switch -c feature/hobby
   ```
2. `app.js`의 `likes`에 한 줄을 더 넣고 커밋해요.
   ```bash
   git add app.js
   git commit -m "좋아하는 것에 항목 추가"
   ```
3. main으로 돌아가 파일을 열어 봐요. 방금 넣은 항목이 없어요.
   ```bash
   git switch main
   ```
4. main에서는 다른 파일을 고쳐요. `README.md`의 `배운 것` 아래에 `- 브랜치 나누기`를 한 줄 더하고 저장한 뒤 커밋해요.
   ```bash
   git add README.md
   git commit -m "README에 브랜치 나누기 추가"
   ```
5. 갈라진 모습을 그래프로 봐요.
   ```bash
   git log --oneline --graph --all
   ```
6. main에 기능 브랜치를 합쳐요. 두 갈래가 모이는 병합 커밋이 생겨요.
   ```bash
   git merge feature/hobby -m "hobby 기능 합치기"
   git log --oneline --graph --all
   ```
7. 다 쓴 브랜치는 지우고 올려요.
   ```bash
   git branch -d feature/hobby
   git push
   ```
8. (선택) VS Code 확장 **Git Graph**를 설치하면 상태 표시줄의 **Git Graph**에서 그래프를 그림으로 봐요.

   ![VS Code Git Graph 확장으로 본 브랜치 그래프](img/08-git-graph.svg)

## Copilot으로 해 보기 (손으로 한 번 끝낸 뒤에)
- Chat에 "갈라진 브랜치 모양을 그래프로 보는 git 명령을 알려 줘"라고 물어 6번과 비교해요.
- 일부러 `git swich main`처럼 오타를 내고, 실패한 명령 옆 반짝이 → **Explain using Copilot**으로 원인을 들어요.

## 다 됐는지 확인
- 6번의 `git log --oneline --graph --all` 결과를 채팅에 올려요.

## 막혔을 때
- **`would be overwritten by checkout`**: 커밋 안 한 변경이 있어요. 커밋하거나 `git restore 파일`로 정리해요.
- **`is not fully merged`**: 아직 합치지 않았어요. merge하거나, 버릴 거면 `git branch -D`를 써요.
- **merge 중 편집기가 열렸어요**: 저장하고 닫아요.
- **`CONFLICT`가 나왔어요**: 카드 2-4에서 배워요. 지금은 `git merge --abort`로 취소해요.
- **브랜치 이름에 띄어쓰기를 넣었어요**: `-`나 `/`로 이어 써요.
