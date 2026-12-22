# 카드 2-5. 짝과 PR 주고받기
> 2일차 5교시 · 예상 시간 25분 · 짝 활동

## 목표
- 할 일을 Issue로 만들고, 브랜치에서 작업해 Pull Request(PR)로 올려요.
- 짝이 PR을 리뷰·승인한 뒤 머지해요.
- 좋은 커밋 메시지와 PR 제목을 써요.

## 시작 전 상태
- 이번에는 **B의 저장소**에서 역할을 바꿔 해요(B가 A를 초대).

## 흐름
```mermaid
flowchart LR
  I["Issue"] --> B["브랜치<br/>커밋 + push"] --> P["PR"] --> R["리뷰·승인"] --> M["머지"] --> C["Issue 자동 닫힘"]
```

## 따라 하기
1. **저장소 주인**: **Issues → New issue**로 `배운 것에 Pull Request 추가하기` 이슈를 만들고, **Assignees**에 짝을 지정해요. 이슈 번호(예: `#3`)를 기억해요.
2. **짝**: 초대를 수락하고 저장소를 clone한 뒤 브랜치를 만들어요. 내 `github-lesson`과 이름이 겹치지 않게 `pair-lesson-2` 폴더로 받아요.
   ```bash
   cd ~/Desktop/git-class
   git clone https://github.com/저장소주인아이디/github-lesson.git pair-lesson-2
   cd pair-lesson-2
   git switch -c feature/learned-pr
   ```
3. **짝**: `app.js`의 `learned`에 `"Pull Request 보내기",` 한 줄을 넣고 커밋해 올려요.
   ```bash
   git add app.js
   git commit -m "배운 것에 Pull Request 추가"
   git push -u origin feature/learned-pr
   ```
4. **짝**: **Compare & pull request**를 눌러요. base `main` ← compare `feature/learned-pr`인지 확인하고, 제목 `배운 것에 Pull Request 추가`, 본문 첫 줄에 `Closes #3`을 써서 **Create pull request**를 눌러요. 머지되면 이슈가 자동으로 닫혀요.

   ![PR 만들기 화면: base와 compare, 제목, 본문의 Closes, 만들기 버튼](img/10-open-pr.svg)
5. **저장소 주인**: **Files changed**에서 바뀐 줄을 보고, 줄 번호 옆 **+**로 한 줄 의견을 남겨요.
6. **저장소 주인**: **Review changes** → **Approve** → **Submit review**를 눌러요.

   ![PR의 Files changed에서 Review changes, Approve, Submit review](img/10-approve.svg)
7. **저장소 주인**: **Merge pull request → Confirm merge** 후 **Delete branch**로 정리해요.
8. **Issues** 탭에서 `#3`이 닫혔는지 확인해요.
9. 둘 다 `git switch main` 후 `git pull`로 머지된 내용을 받아요.

## 좋은 메시지 쓰는 법
| 아쉬운 예 | 좋은 예 |
|---|---|
| `수정` | `배운 것에 Pull Request 추가` |
| `asdf` | `README 오탈자 수정` |
| `app.js 바꿈` | `좋아하는 것 목록에 항목 2개 추가` |

한 줄로 무엇을 했는지 쓰고, 한 커밋·한 PR에는 한 가지 일만 담아요.

## Copilot으로 해 보기 (손으로 한 번 끝낸 뒤에)
- 메시지를 먼저 직접 쓴 뒤 **Generate Commit Message** 결과와 비교해 더 나은 쪽으로 커밋해요.
- Chat에 "`Closes #3`을 PR 본문에 쓰면 무슨 일이 생겨?"라고 물어 8번 결과와 맞는지 봐요.

## 다 됐는지 확인
- 머지된 PR 주소와 닫힌 이슈 주소를 채팅에 올려요.

## 막혔을 때
- **`destination path 'github-lesson' already exists`**: clone 주소 뒤에 폴더 이름 `pair-lesson-2`를 빼먹었어요.
- **Compare & pull request가 안 보여요**: **Pull requests → New pull request**에서 compare를 내 브랜치로 골라요.
- **`has no upstream branch`**: 새 브랜치 첫 push는 `-u origin 브랜치이름`이 필요해요.
- **이슈가 안 닫혀요**: `Closes #번호`는 PR 본문에, main으로 머지될 때 닫혀요.
- **Approve가 비활성이에요**: 내가 연 PR은 내가 승인할 수 없어요.
- **`This branch has conflicts`**: 카드 2-4처럼 `git pull origin main`으로 합치고 해결한 뒤 push해요.
