# 카드 4-5. 품질 자동화 1: 코드 검사 붙이기
> 4일차 5교시 · 예상 시간 25분 · 조 활동

## 목표
- 코드 검사(**lint**, 안 쓰는 변수 같은 실수를 찾는 검사)를 Copilot과 함께 붙여요.
- 테스트는 통과해도 lint가 막는 PR을 봐요.

## 시작 전 상태
- `test`가 필수 검사예요(카드 3-6).
- 기능 PR이 `develop`에 머지됐어요.

## 머지까지 지나는 문
```mermaid
flowchart LR
  P["PR"] --> T["test<br/>맞게 움직이나"] --> L["lint<br/>실수가 없나"] --> O["사람 승인"] --> M["머지"]
```

## 따라 하기

### 1. 대표 1명: Copilot에게 부탁하기
화면을 공유해요. 검사 규칙은 `eslint.config.js`에 미리 들어 있어요.
1. `develop`에서 **Sync Changes** 후 `feature/lint` 브랜치를 만들어요.
2. Copilot Chat **Agent**에 보내요.
   ```text
   .github/workflows/ci.yml에 lint 잡을 추가해 줘.
   - test 잡과 같은 모양으로, 잡 이름은 lint.
   - 마지막 스텝에서 npx --yes eslint@10.16.0 . 을 실행해.
   - test 잡과 다른 파일은 고치지 마.
   ```
3. 바뀐 줄을 함께 읽어요. `lint:`가 `test:`와 같은 위치에서 시작하면 맞아요.

<details><summary>이런 모양이면 돼요</summary>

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

</details>

4. `코드 검사(lint) 추가`로 커밋하고 PR을 열어요. `test`와 `lint`가 초록이면 승인받고 머지해요.

### 2. 조장: 필수 검사에 넣기
**Settings → Rules → Rulesets → main, develop 보호**의 **Require status checks to pass**에 `lint`를 추가하고 저장해요.

### 3. 다른 조원 1명: 걸리는지 보기
1. `develop`에서 **Sync Changes** 후 `feature/break-lint` 브랜치를 만들어요.
2. `app.js` 맨 아래에 `let unused = 1;`을 넣고 커밋해 PR을 열어요.
3. `test`는 초록인데 `lint`만 빨간색이에요. **Details**에서 이유를 읽고 PR을 닫아요.

## 다 됐는지 확인
- `test`는 초록, `lint`는 빨간 PR 화면을 채팅에 올려요.

## 막혔을 때
- **`lint`가 안 돌아요**: 들여쓰기를 위의 모양과 비교해요.
- **처음부터 `lint`가 빨간색이에요**: 로그에 나온 줄을 Copilot에게 보여 주고 고쳐 달라고 해요. 같은 PR에 올리면 돼요.
- **Add checks에 `lint`가 없어요**: `lint`가 한 번 돈 뒤에 나와요.
