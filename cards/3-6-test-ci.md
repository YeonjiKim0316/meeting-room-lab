# 카드 3-6. PR마다 테스트 자동으로 돌리기
> 3일차 6교시 · 예상 시간 25분 · 조 활동

## 목표
- PR을 열면 테스트가 저절로 돌게 해요.
- 테스트가 실패하면 머지할 수 없게 막아요.

## 시작 전 상태
- 카드 3-5에서 내 저장소의 워크플로를 실행해 봤어요. 이제 **조 저장소**로 돌아와요.
- 역할을 정해요: **작성** 1명, **실험** 1명, **규칙** 조장. 2명이면 작성과 실험을 한 사람이 해요.

## 한눈에 보기
```mermaid
flowchart LR
  P["PR"] --> T{"test 통과?"}
  T -- 예 --> A["승인 후 머지"]
  T -- 아니오 --> X["머지 잠김"]
```

## 따라 하기

### 1. 작성: CI 만들기
```bash
cd ~/Desktop/git-class/team-portfolio
git switch develop
git pull
git switch -c feature/ci
mkdir -p .github/workflows
```
`.github/workflows/ci.yml`을 만들어요.
```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main, develop]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: lts/*
      - name: 테스트 실행
        run: npm test
```
```bash
git add .github
git commit -m "PR마다 테스트 자동 실행"
git push -u origin feature/ci
```
PR(base `develop`)을 열고 **CI / test**가 초록이 되면 다른 조원이 승인하고 머지해요.

### 2. 규칙: 필수 검사로 지정하기
**Settings → Rules → Rulesets → main, develop 보호**에서 **Require status checks to pass**를 체크하고 **Add checks**에서 `test`를 골라 **Save changes**를 눌러요.

### 3. 실험: 테스트를 깨는 PR 열기
```bash
cd ~/Desktop/git-class/team-portfolio
git switch develop
git pull
git switch -c feature/break-test
```
`app.js`의 `visibleMembers`에서 `!==`를 `===`로 바꾸고 `npm test`가 실패하는지 봐요.
```bash
git commit -am "일부러 깨뜨리기"
git push -u origin feature/break-test
```
GitHub에서 **Compare & pull request**를 눌러 PR(base `develop`)을 열어요.

### 4. 모두: 잠긴 머지 버튼 보기
PR 아래에 빨간 X가 뜨고 머지 버튼이 잠겨요. **Details**에서 어떤 테스트가 실패했는지 찾아요.

![CI가 실패해 Merge 버튼이 잠긴 PR 아래쪽](img/3-6-checks-blocked.svg)

### 5. 실험: 고쳐서 초록 보기
`===`를 `!==`로 되돌려 커밋하고 push하면 초록이 돼요. 바뀐 것이 없으니 **Close pull request**로 닫아요.

### 6. 모두: 최신으로 받기
```bash
cd ~/Desktop/git-class/team-portfolio
git switch develop
git pull
```

## 다 됐는지 확인
- 빨간 X와 잠긴 머지 버튼이 보이는 캡처를 채팅에 올려요.

## 막혔을 때
- **Add checks에 `test`가 없어요**: 1번 PR에서 CI가 한 번 돈 뒤에 나와요.
- **`npm test`가 내 컴퓨터에서는 되는데 GitHub에서 실패해요**: 커밋하지 않은 파일이 있는지 `git status`로 봐요.
- **검사가 `Expected`로 멈춰 있어요**: 그 브랜치에 `ci.yml`이 없어요. `git pull origin develop` 후 다시 push해요.
