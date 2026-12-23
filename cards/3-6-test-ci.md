# 카드 3-6. 테스트가 실패하면 머지 막기
> 3일차 6교시 · 예상 시간 20분 · 조 활동

## 목표
- PR마다 저절로 도는 테스트를 필수 검사로 지정해요.
- 테스트가 실패한 PR은 머지할 수 없는 것을 봐요.

## 시작 전 상태
- 이제 내 저장소에서 **조 저장소**로 돌아와요. VS Code로 `team-portfolio`를 열어요.
- 조 저장소에는 CI(PR마다 테스트를 돌리는 워크플로)가 이미 들어 있어요. `.github/workflows/ci.yml`을 열어 봐요. 앞 교시의 `test`와 똑같아요.

## 한눈에 보기
```mermaid
flowchart LR
  P["PR"] --> T{"test 통과?"}
  T -- 예 --> A["승인 후 머지"]
  T -- 아니오 --> X["머지 잠김"]
```

## 따라 하기

### 1. 조장: 필수 검사로 지정하기
**Settings → Rules → Rulesets → main, develop 보호**에서 **Require status checks to pass**를 체크하고, **Add checks**에서 `test`를 골라 **Save changes**를 눌러요.

### 2. 조원 1명: 테스트를 깨는 PR 열기
다른 조원은 화면을 함께 봐요.
1. `develop`에서 **Sync Changes** 후 `feature/break-test` 브랜치를 만들어요.
2. `app.js`의 `visibleMembers`에서 `!==`를 `===`로 바꿔요.
3. `일부러 깨뜨리기`로 커밋하고 **Publish Branch**를 눌러요.
4. GitHub에서 PR을 열어요. base는 `develop`이에요.

### 3. 모두: 잠긴 머지 버튼 보기
PR 아래에 빨간 X가 뜨고 머지 버튼이 잠겨요. **Details**에서 어떤 테스트가 실패했는지 찾아요.

![CI가 실패해 Merge 버튼이 잠긴 PR 아래쪽](img/3-6-checks-blocked.svg)

### 4. 고쳐서 초록 보기
`===`를 `!==`로 되돌려 커밋하고 **Sync Changes**를 눌러요. 같은 PR의 검사가 초록으로 바뀌어요. 바뀐 것이 없으니 **Close pull request**로 닫아요.

## 다 됐는지 확인
- 빨간 X와 잠긴 머지 버튼이 보이는 캡처를 채팅에 올려요.

## 막혔을 때
- **Add checks에 `test`가 없어요**: **Actions → CI → Run workflow**로 한 번 돌리고 다시 찾아요.
- **PR이 `main`을 향해요**: PR 제목 옆 **Edit**에서 base를 `develop`으로 바꿔요.
- **검사가 `Expected`로 멈춰 있어요**: 규칙에 고른 이름이 `test`인지 봐요.
