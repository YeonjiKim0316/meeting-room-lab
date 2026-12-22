# 카드 4-5. 품질 자동화 1: 규칙을 자동으로 지키기
> 4일차 5교시 · 예상 시간 25분 · 조 활동

## 목표
- 코드 검사(**lint**, 안 쓰는 변수 같은 실수를 찾는 검사)를 추가해 실수를 자동으로 찾아요.
- PR 템플릿으로 확인할 것을, **CODEOWNERS**(파일마다 승인할 사람을 적은 목록)로 확인할 사람을 정해요.

## 시작 전 상태
- `develop`에 `ci.yml`이 있고 `test`가 필수 검사예요(카드 3-6).
- 역할을 정해요: **검사** 1명, **템플릿** 1명, **규칙** 조장. 2명이면 조장이 템플릿도 맡아요.

## 머지까지 지나는 문
```mermaid
flowchart LR
  P["PR"] --> T["test"] --> L["lint"] --> O["코드 오너 승인"] --> R["대화 모두 해결"] --> M["머지"]
```

## 따라 하기

### 1. 검사: lint 추가하기
```bash
git switch develop
git pull
git switch -c feature/lint
git mv starter/eslint.config.example.js eslint.config.js
```
`.github/workflows/ci.yml` 맨 아래에 붙여 넣어요. `lint:`는 `test:`와 같은 위치에서 시작해요.
```yaml
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: lts/*
      - name: 코드 검사
        run: npx --yes eslint@10.16.0 .
```
```bash
git add .
git commit -m "코드 검사(lint) 추가"
git push -u origin feature/lint
```
PR(base `develop`)을 열고 `test`와 `lint`가 초록이면 다른 조원이 승인하고 머지해요.

### 2. 템플릿: PR 템플릿과 CODEOWNERS 옮기기
1번 PR이 **머지된 뒤에** 시작해요. 그래야 이 PR에도 `lint`가 돌아요.
```bash
git switch develop
git pull
git switch -c feature/pr-template
git mv starter/.github/pull_request_template.md .github/pull_request_template.md
git mv starter/.github/CODEOWNERS .github/CODEOWNERS
```
`.github/CODEOWNERS`의 아이디를 조원 모두의 아이디로 바꿔요.
```text
*        @kimgit @parkgit @leegit
```
```bash
git add .
git commit -m "PR 템플릿과 CODEOWNERS 추가"
git push -u origin feature/pr-template
```

### 3. 모두: 템플릿 PR 머지하기
PR을 열고 `test`와 `lint`가 초록인지 보고 승인, 머지해요.

### 4. 규칙: 문 더 세우기
**Settings → Rules → Rulesets → main, develop 보호**에서 추가로 체크하고 저장해요.
- **Require review from Code Owners**
- **Require conversation resolution before merging**
- **Require status checks to pass**에 `lint` 추가

### 5. 검사: 걸리는지 보기
```bash
git switch develop
git pull
git switch -c feature/break-lint
```
`app.js` 맨 아래에 `let unused = 1;`을 넣고 커밋, push, PR까지 해요. `test`는 초록인데 `lint`만 빨간색이에요. **Details**에서 이유를 읽고 PR을 닫아요.

PR 본문에 템플릿이 채워졌는지도 봐요.

## 다 됐는지 확인
- `test`는 초록, `lint`는 빨간 PR 화면을 채팅에 올려요.

## 막혔을 때
- **`lint`가 안 돌아요**: 들여쓰기가 `test:`와 같은지 봐요.
- **`fatal: destination directory does not exist`**: `mkdir -p .github`를 먼저 해요.
- **CODEOWNERS에 경고가 떠요**: 아이디가 틀렸거나 조직 초대를 수락하지 않았어요.
- **Add checks에 `lint`가 없어요**: `lint`가 한 번 돈 뒤에 나와요.
