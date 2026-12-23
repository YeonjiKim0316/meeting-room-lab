# 카드 2-7. 리뷰받고 고치기, 하던 일 치워 두기
> 2일차 7교시 · 예상 시간 30분 · 짝 활동

## 목표
- 리뷰에서 고쳐 달라는 요청(**Request changes**)을 주고받아요.
- 하던 일을 잠깐 치워 두고(stash) 급한 일을 먼저 끝내요.

## 시작 전 상태
- 둘 다 **내 저장소** `github-lesson`을 VS Code로 열어요. 짝은 카드 2-4에서 초대했어요.
- 이슈 `소개 문장 더 구체적으로 쓰기`가 열려 있어요(카드 2-1).

## 한눈에 보기
회사에서는 리뷰를 기다리는 동안 다음 일을 시작해요. 그러다 "고쳐 주세요"가 오면 하던 일을 치워 두고 돌아가요.
```mermaid
sequenceDiagram
  participant M as 나
  participant P as 짝
  M->>P: 소개 고친 PR
  Note over M: 다음 일을 시작
  P->>M: 고쳐 주세요
  Note over M: stash로 치워 두기
  M->>P: 고쳐서 다시 올리기
  P->>M: 승인
  Note over M: 치워 둔 일 꺼내기
```

## 따라 하기

둘 다 자기 저장소에서 동시에 해요.

### 1. 소개 고쳐서 PR 보내기
1. `main`에서 **Sync Changes**를 누르고 `feature/intro` 브랜치를 만들어요.
2. `app.js`의 `intro`를 고치고 커밋한 뒤 **Publish Branch**를 눌러요.
3. PR을 열어요. 본문에 `Closes #번호`를 쓰고 **Reviewers**에서 짝을 골라요.

### 2. 기다리는 동안 다음 일 시작하기
1. `main`으로 바꾸고 `feature/more-likes` 브랜치를 만들어요.
2. `app.js`의 `likes`에 한 줄을 더 넣고 **저장만** 해요. 아직 커밋하지 않아요.

### 3. 짝의 PR에 고칠 점 요청하기
1. 짝의 PR에서 **Files changed**를 열고, 바뀐 줄 옆 **+**로 고칠 점을 하나 남겨요. 예: "무엇을 만들어 봤는지도 넣어 주세요."
2. **Review changes → Request changes → Submit review**를 눌러요.

### 4. 하던 일 치워 두고 고치기
1. 왼쪽 아래에서 `feature/intro`로 바꿔 봐요. 하던 일이 덮어써진다는 경고가 나와요. **Cancel**을 눌러요.
2. **Source Control ⋯ → Stash → Stash**를 누르고, 메시지 칸은 그대로 Enter를 눌러요. **Changes**가 비어요.
3. 이제 `feature/intro`로 바꿔요. 짝의 의견대로 `intro`를 고치고 커밋한 뒤 **Sync Changes**를 눌러요. 같은 PR에 들어가요.
4. PR의 짝 의견에 "고쳤어요"라고 답하고, **Reviewers**의 짝 이름 옆 **↻**로 다시 봐 달라고 해요.

### 5. 승인하고 머지하기
1. 짝의 PR에서 고친 줄을 확인하고 **Approve**해요.
2. 내 PR이 승인되면 머지하고 **Delete branch**를 눌러요. 이슈가 닫혔는지 봐요.

### 6. 하던 일 꺼내기
1. `feature/more-likes`로 바꿔요.
2. **Source Control ⋯ → Stash → Pop Latest Stash**를 눌러요. 넣던 줄이 돌아와요.
3. 커밋하고 **Publish Branch**를 눌러요. PR은 카드 2-8이 끝난 뒤 혼자 해 봐요.

## 같은 명령
| 버튼 | 명령 |
|---|---|
| **Stash** | `git stash` |
| **Pop Latest Stash** | `git stash pop` |

## 다 됐는지 확인
- 고칠 점을 요청받고, 고치고, 승인받은 PR 주소를 채팅에 올려요.

## 막혔을 때
- **경고 없이 브랜치가 바뀌었어요**: `intro` 커밋을 했는지, `likes`를 저장했는지 봐요. 하던 일이 따라왔으면 `feature/more-likes`로 돌아가 4의 2번부터 해요.
- **새로 만든 파일이 안 치워져요**: **Stash (Include Untracked)**를 써요.
- **꺼냈더니 충돌이 나요**: 카드 2-5처럼 고르고 **+**로 담아요. 치워 둔 것은 남아 있으니 확인한 뒤 **⋯ → Stash → Drop Stash...**로 지워요.
- **짝이 없어요**: 승인은 건너뛰고, 내 PR에 의견을 달고 그대로 고쳐 봐요.
