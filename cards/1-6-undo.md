# 카드 1-6. 실수 되돌리기
> 1일차 6교시 · 예상 시간 15분

## 목표
- 커밋하기 전에 고친 파일을 되돌려요(restore).
- 이미 올린 커밋은 기록을 지우지 않고 취소해요(revert).

## 시작 전 상태
- 카드 1-5에서 `git-practice`를 GitHub에 올렸어요.
- VS Code에서 `git-practice`를 열었어요.

## 상황별로 고르기
```mermaid
flowchart TD
  S{"커밋했나요?"}
  S -- "아직이에요" --> A["restore<br/>고친 내용을 버려요"]
  S -- "커밋하고 올렸어요" --> B["revert<br/>취소하는 커밋을 하나 더 쌓아요"]
```

## 따라 하기

VS Code에서 **Terminal → New Terminal**을 열어요.

### 1. 고치던 파일 되돌리기
1. 파일을 일부러 망치고 되돌려요.
   ```bash
   echo "망친 줄" >> hello.md
   git restore hello.md
   git status
   ```
   `nothing to commit`이 나오면 성공이에요. 파일 옆 **↶**(Discard Changes) 버튼과 같아요.
2. 이미 담았다면(add) 먼저 빼고 되돌려요.
   ```bash
   echo "잘못 담은 줄" >> hello.md
   git add hello.md
   git restore --staged hello.md
   git restore hello.md
   ```
   `--staged`는 담은 것만 빼요. 파일 옆 **−**(Unstage Changes) 버튼과 같아요.

### 2. 올린 커밋 취소하기
1. 잘못된 커밋을 올려요.
   ```bash
   echo "잘못 올린 내용" >> hello.md
   git commit -am "잘못된 커밋"
   git push
   ```
2. 취소하고 다시 올려요. `HEAD`는 **지금 보고 있는 맨 위 커밋**이에요.
   ```bash
   git revert HEAD --no-edit
   git push
   git log --oneline -3
   ```
   `Revert "잘못된 커밋"`이 새로 쌓이고, `hello.md`는 원래대로 돌아와요.

## 왜 지우지 않고 revert를 쓸까요
올린 커밋은 다른 사람이 이미 받아 갔을 수 있어요. 기록을 지우면 서로 어긋나요. revert는 기록을 남긴 채 내용만 되돌려요. 내일은 PR의 **Revert** 버튼으로 같은 일을 해요.

## 다 됐는지 확인
- GitHub의 **Commits** 화면에서 `Revert "잘못된 커밋"`이 보이는 캡처를 채팅에 올려요.

## 막혔을 때
- **restore한 내용을 살리고 싶어요**: 커밋하지 않은 변경은 Git으로 되살릴 수 없어요. 중요하면 먼저 커밋해요.
- **글자를 쓰는 화면에 갇혔어요**: `Esc`를 누르고 `:wq`를 친 뒤 Enter를 눌러요. 다음에는 `--no-edit`를 붙여요.
- **`git commit -am`이 새 파일을 안 담아요**: `-a`는 이미 커밋한 적 있는 파일만 담아요. 새 파일은 `git add`부터 해요.
