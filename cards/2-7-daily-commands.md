# 카드 2-7. 실무에서 자주 쓰는 명령
> 2일차 7교시 · 예상 시간 25분

## 목표
- 하던 일 치워 두기(stash)와 커밋 하나만 가져오기(cherry-pick)를 직접 해요.
- 커밋 정리(rebase -i)와 잃어버린 커밋 찾기(reflog)는 강사 화면으로 봐요.

## 시작 전 상태
- 실수해도 괜찮게 `git-practice` 폴더에서 해요. `git status`가 깨끗해요.

## 어떤 명령을 쓸까
```mermaid
flowchart TD
  Q{"지금 상황은?"}
  Q -- "하던 일을 잠깐 치워야 해요" --> S["git stash"]
  Q -- "다른 브랜치의 커밋 하나만 필요해요" --> C["git cherry-pick"]
  Q -- "push 전에 커밋을 정리하고 싶어요" --> R["git rebase -i"]
  Q -- "커밋이 사라진 것 같아요" --> L["git reflog"]
```

## 따라 하기

### 1. stash: 하던 일을 잠깐 치워 두기
커밋하기 애매한데 급히 다른 브랜치로 가야 할 때 써요.
```bash
cd ~/Desktop/git-class/git-practice
echo "하다 만 작업" >> hello.md
git stash
git status
git stash list
git stash pop
git restore hello.md
```
- 새 파일까지 치우려면 `git stash -u`를 써요.

### 2. cherry-pick: 다른 브랜치의 커밋 하나만 가져오기
`git switch -c 이름`은 브랜치를 만들어 옮겨 가는 명령이에요. VS Code의 **Create new branch...**와 같아요.
```bash
git switch -c experiment
echo "쓸 만한 수정" > useful.md
git add useful.md
git commit -m "쓸 만한 수정"
git log --oneline -1          # 커밋 번호 복사
git switch main
echo "main에서 한 일" > main-work.md
git add main-work.md
git commit -m "main에서 한 일"
git cherry-pick 커밋번호
git log --oneline --graph --all -5
```
그 커밋 하나만 main에 들어와요. 복사본이라 커밋 번호는 달라요.

## 3. 함께 보기 · rebase -i: push 전에 커밋 정리하기
자잘한 커밋 3개를 하나로 합쳐 봐요.
```bash
echo "1" > tiny.md && git add tiny.md && git commit -m "작은 수정 1"
echo "2" >> tiny.md && git commit -am "작은 수정 2"
echo "3" >> tiny.md && git commit -am "작은 수정 3"
git rebase -i HEAD~3
```
편집기에서 첫 줄은 `pick` 그대로, 아래 두 줄은 `squash`(또는 `s`)로 바꿔 저장하고, 메시지 창이 또 열리면 합친 메시지를 써요.
- 꼬이면 `git rebase --abort`로 돌아가요.
- **이미 push한 커밋은 rebase하지 않아요.** 다른 사람과 기록이 어긋나요.

## 4. 함께 보기 · reflog: 잃어버린 커밋 찾기
reflog는 HEAD가 움직인 발자취예요. reset으로 날린 커밋도 찾아요.
```bash
git reset --hard HEAD~2       # 커밋 2개를 날려요
git log --oneline -3
git reflog                    # 발자취
git reset --hard "HEAD@{1}"   # 한 걸음 전으로
git log --oneline -3
```
- 지운 브랜치는 reflog에서 마지막 커밋 번호를 찾아 `git switch -c 새이름 커밋번호`로 살려요.
- PowerShell에서는 `"HEAD@{1}"`처럼 따옴표를 꼭 붙여요.

## 다 됐는지 확인
- `git log --oneline --graph --all -5` 결과를 채팅에 올려요.

## 막혔을 때
- **`git stash pop`에서 충돌이 나요**: 카드 2-5처럼 해결한 뒤 `git stash drop`으로 정리해요.
- **cherry-pick에서 충돌이 나요**: 해결하고 `git add` → `git cherry-pick --continue`. 그만두려면 `--abort`.
- **rebase 편집기가 vim으로 열려요**: `Esc` → `:q!` → Enter 후 `git rebase --abort`로 돌아가요.
- **`reset --hard`는 커밋 안 한 변경을 지워요**: reflog로도 못 살려요. 먼저 커밋하거나 stash해요.
