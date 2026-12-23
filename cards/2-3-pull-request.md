# 카드 2-3. PR 열고 머지하기, 되돌리기
> 2일차 3교시 · 예상 시간 25분

## 목표
- Pull Request(PR)로 브랜치를 `main`에 합쳐요.
- 합친 뒤 문제가 있으면 **Revert** 버튼으로 되돌려요.

## 시작 전 상태
- `feature/hobby` 브랜치를 GitHub에 올렸어요(카드 2-2).

## 한눈에 보기
PR은 "제 작업을 `main`에 합쳐 주세요"라는 요청이에요.
```mermaid
flowchart LR
  I["이슈"] --> B["브랜치"] --> P["PR"] --> M["머지"] --> C["이슈 자동 닫힘"]
  M -. "문제가 있으면" .-> R["Revert"]
```

## 따라 하기

### 1. PR 열기
1. GitHub 저장소에서 **Compare & pull request**를 눌러요.
2. base는 `main`, compare는 `feature/hobby`예요.
3. 제목은 `좋아하는 것에 취미 추가`, 본문 첫 줄은 `Closes #1`예요. 번호는 내 이슈 번호로 바꿔요.
4. **Create pull request**를 눌러요.

   ![PR 만들기 화면: base와 compare, 제목, 본문의 Closes, 만들기 버튼](img/10-open-pr.svg)

### 2. 확인하고 머지하기
1. **Files changed**에서 내가 바꾼 줄만 있는지 봐요.
2. **Merge pull request → Confirm merge**를 누르고 **Delete branch**로 정리해요.
3. **Issues**에서 이슈가 저절로 닫혔는지 봐요.
4. 1~2분 뒤 내 사이트에 취미가 나오는지 봐요.

### 3. 내 컴퓨터도 맞추기
VS Code에서 `main`으로 바꾸고 **Sync Changes**를 눌러요. 합쳐진 내용이 들어와요.

### 4. 되돌려 보기
합친 뒤에 마음이 바뀌었다고 해 봐요.
1. 머지된 PR 화면 아래쪽에서 **Revert**를 눌러요. 되돌리는 PR이 새로 만들어져요.
2. **Create pull request → Merge pull request**를 눌러요. `main`에서 취미가 빠져요. 기록은 지워지지 않고 하나 더 쌓여요.
3. 취미를 다시 넣고 싶으면 방금 머지한 되돌리기 PR에서 **Revert**를 한 번 더 해요.
4. VS Code에서 **Sync Changes**로 받아요.

## 좋은 메시지 쓰는 법
| 아쉬운 예 | 좋은 예 |
|---|---|
| `수정` | `좋아하는 것에 취미 추가` |
| `asdf` | `README 오탈자 수정` |

한 커밋, 한 PR에는 한 가지 일만 담아요.

## 다 됐는지 확인
- 머지된 PR 주소와 되돌린 PR 주소를 채팅에 올려요.

## 막혔을 때
- **Compare & pull request가 안 보여요**: **Pull requests → New pull request**에서 compare를 내 브랜치로 골라요.
- **이슈가 안 닫혔어요**: `Closes #번호`가 PR 본문에 있어야 해요. 이번에는 직접 닫아요.
- **Revert가 안 보여요**: 머지된 PR인지, 내 저장소인지 봐요.
