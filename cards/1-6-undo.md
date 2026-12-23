# 카드 1-6. 실수 되돌리기
> 1일차 6교시 · 예상 시간 20분

## 목표
- 방금 한 커밋의 메시지나 빠뜨린 파일을 고쳐요(amend).
- 고치던 파일, 담아 둔 파일을 되돌려요(restore).
- 이미 올린 커밋은 기록을 지우지 않고 되돌려요(revert).

## 시작 전 상태
- 카드 1-5에서 `git-practice`를 GitHub에 올렸어요.

## 상황별로 고르기
```mermaid
flowchart TD
  S{"어떤 실수?"}
  S --> A["파일을 고치다 망침<br/>(add 전)"] --> A1["git restore 파일"]
  S --> B["add한 걸 빼고 싶음"] --> B1["git restore --staged 파일"]
  S --> C["방금 커밋을 고치고 싶음<br/>(push 전)"] --> C1["git commit --amend"]
  S --> D["이미 push한 커밋 취소"] --> D1["git revert 커밋번호"]
```
파일을 빠뜨렸을 땐 `git add 파일` 후 `git commit --amend --no-edit`예요.

명령에 나오는 `HEAD`는 **지금 보고 있는 커밋**이에요. 보통 맨 위의 최근 커밋이고, `HEAD~1`은 그 바로 앞 커밋이에요.

## 따라 하기
1. 메시지를 틀리게 커밋하고 고쳐요. 새 커밋 없이 맨 위 커밋의 메시지만 바뀌어요.
   ```bash
   cd ~/Desktop/git-class/git-practice
   echo "되돌리기 연습" > undo.md
   git add undo.md
   git commit -m "오타있는 메세지"
   git commit --amend -m "undo.md 추가"
   git log --oneline -3
   ```
2. 빠뜨린 파일을 같은 커밋에 넣어요.
   ```bash
   echo "빠뜨린 파일" > forgot.md
   git add forgot.md
   git commit --amend --no-edit
   git show --stat HEAD
   ```
3. 고치던 파일을 되돌려요.
   ```bash
   echo "망친 줄" >> hello.md
   git restore hello.md
   git status
   ```
4. add한 파일을 스테이징에서 빼요. 파일 내용은 그대로예요. 마지막 줄로 정리까지 해요.
   ```bash
   echo "아직 안 담을래" >> undo.md
   git add undo.md
   git restore --staged undo.md
   git status
   git restore undo.md
   ```
5. 올린 뒤에 취소해요. `Revert "잘못된 커밋"`이라는 새 커밋이 생겨 기록은 남고 내용만 돌아가요.
   ```bash
   git push
   echo "잘못 올린 내용" >> hello.md
   git commit -am "잘못된 커밋"
   git push
   git revert HEAD --no-edit
   git push
   git log --oneline -3
   ```

## 왜 push한 뒤에는 revert를 쓸까요
amend와 reset은 기록을 바꿔서 이미 받아 간 사람과 어긋나요. revert는 취소하는 커밋을 새로 쌓아요.

## 맛보기: reset --soft
방금 커밋(push 전)을 없던 일로 하고 내용은 스테이징에 남겨요. 연습용 커밋을 새로 만들고, push하지 않은 채로 해 봐요.
```bash
echo "취소할 줄" >> hello.md
git commit -am "취소할 커밋"
git reset --soft HEAD~1
git status
```
`hello.md`가 초록색으로 남아 있으면 성공이에요. 연습한 줄은 정리해요.
```bash
git restore --staged hello.md
git restore hello.md
```

## 다 됐는지 확인
- `git log --oneline -5`에서 `Revert "잘못된 커밋"`이 보이는 화면을 채팅에 올려요.

## 막혔을 때
- **amend 후 push가 `rejected`예요**: 올린 커밋을 amend했어요. `git pull --no-rebase` 후 push하고, 다음부터 revert를 써요.
- **글자를 쓰는 화면에 갇혔어요**: `Esc`를 누르고 `:wq`를 친 뒤 Enter를 눌러요.
- **`git commit -am`이 새 파일을 안 담아요**: `-a`는 추적 중인 파일만 담아요. 새 파일은 `git add`부터 해요.
- **restore한 내용을 살리고 싶어요**: 커밋 안 한 변경은 못 살려요. 중요하면 먼저 커밋해요.
