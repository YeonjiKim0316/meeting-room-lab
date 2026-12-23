# 카드 2-4. 짝과 PR 주고받기
> 2일차 4교시 · 예상 시간 30분 · 짝 활동

## 목표
- 짝의 저장소에서 이슈를 맡아 PR을 보내요.
- 짝의 PR을 읽고 의견을 남긴 뒤 승인해요.

## 시작 전 상태
- 짝(A, B)을 정했어요. 먼저 **A의 저장소**에서 하고, 역할을 바꿔 한 번 더 해요.

## 한눈에 보기
```mermaid
sequenceDiagram
  participant O as 저장소 주인
  participant P as 짝
  O->>P: 초대하고 이슈 맡기기
  P->>O: 브랜치에서 고쳐 PR 보내기
  O->>P: 의견 남기기
  P->>O: 답하거나 고치기
  O->>O: 승인하고 머지
```

## 따라 하기

### 1. 저장소 주인: 초대하고 이슈 맡기기
1. **Settings → Collaborators → Add people**로 짝을 초대해요.

   ![저장소 설정의 Collaborators에서 Add people](img/09-collaborators.svg)
2. 짝이 수락하면 카드 2-1에서 만든 이슈 `배운 것에 Pull Request 추가하기`를 열고 **Assignees**에서 짝을 골라요.

### 2. 짝: 받아서 고치기
1. 메일이나 GitHub 알림에서 **Accept invitation**을 눌러요.
2. VS Code에서 `Git: Clone`으로 짝의 `github-lesson`을 `git-class` 폴더에 받아요. 이름이 같아서 폴더 이름 뒤에 `-1`이 붙어요.
3. `feature/learned-pr` 브랜치를 만들어요.
4. `app.js`의 `learned`에 `"Pull Request 보내기",`를 넣고 커밋한 뒤 **Publish Branch**를 눌러요.

### 3. 짝: PR 보내기
GitHub에서 **Compare & pull request**를 누르고, 본문에 `Closes #번호`와 무엇을 바꿨는지 한 줄을 써요. 오른쪽 **Reviewers**에서 저장소 주인을 골라요.

### 4. 저장소 주인: 리뷰하기
1. **Files changed**에서 바뀐 줄 옆 **+**를 눌러 의견이나 질문을 하나 남겨요.
2. 짝의 답을 읽고 **Review changes → Approve → Submit review**를 눌러요.

   ![PR의 Files changed에서 Review changes, Approve, Submit review](img/10-approve.svg)
3. 머지하고 **Delete branch**를 눌러요.

### 5. 역할 바꾸기
B의 저장소에서 1번부터 한 번 더 해요.

## 리뷰에 쓰기 좋은 말
- "이 줄은 왜 이렇게 했어요?"
- "이 말은 이렇게 바꾸면 더 쉬울 것 같아요."
- "좋아요. 이 부분이 특히 읽기 쉬워요."

## 다 됐는지 확인
- 내가 보낸 PR과 내가 승인한 PR의 주소를 채팅에 올려요.

## 막혔을 때
- **올릴 때 `Permission denied`나 403이 나와요**: 초대를 아직 수락하지 않았어요.
- **어느 폴더가 짝의 것인지 모르겠어요**: `-1`이 붙은 폴더예요. `app.js`의 이름을 봐요.
- **Approve를 누를 수 없어요**: 내가 연 PR은 내가 승인할 수 없어요.
