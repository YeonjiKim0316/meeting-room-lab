# 카드 4-1. hotfix로 급한 오류 고치기
> 4일차 1교시 · 예상 시간 25분 · 조 활동

## 목표
- 공개된 버전의 오류를 `main`에서 바로 고쳐 내보내요.
- 고친 내용을 `main`과 `develop` 모두에 합쳐요.

## 시작 전 상태
- `v1.0`이 공개됐어요(카드 3-8). 늦었으면 README의 따라잡기로 맞춰요.

## 들어온 신고
> "조원 2의 **GitHub 보기**를 눌렀는데 조원 1의 GitHub이 열려요. 누구를 눌러도 그래요."

```mermaid
flowchart LR
  M["main v1.0"] --> H["hotfix/1.0.1"]
  H -- "PR 1" --> M2["main v1.0.1"]
  H -- "PR 2" --> D["develop"]
```

## 따라 하기

### 1. 모두: 오류를 눈으로 보기
공개된 조 포트폴리오에서 여러 조원의 **GitHub 보기**를 눌러요. 테스트가 모두 초록이었는데 왜 못 잡았을지 이야기해요.

### 2. 모두: 테스트로 먼저 잡기
브랜치는 `develop`이 아니라 **`main`에서** 만들어요.
```bash
cd ~/Desktop/git-class/team-portfolio
git switch main
git pull
git switch -c hotfix/1.0.1
```
`test/basic.test.js` 맨 아래에 붙여 넣고 `npm test`를 돌려요. 새 테스트만 실패해야 해요.
```js
test("조원마다 자기 GitHub 주소로 연결한다", () => {
  assert.equal(githubUrl({ github: "second" }), "https://github.com/second");
});
```

### 3. 모두: 고치기
`app.js`의 `githubUrl` 함수에서 원인을 찾아요. 한 곳만 바꾸면 돼요. 모두 통과하면 화면에서도 확인해요.

### 4. 대표 1명: 올리기
`index.html`의 버전을 `v1.0.1`로 바꾸고 올려요.
```bash
git add app.js test index.html
git commit -m "GitHub 링크가 모두 조원 1로 가던 오류 수정"
git push -u origin hotfix/1.0.1
```
PR을 두 개 열어요. 하나는 base `main`, 하나는 base `develop`이에요.

### 5. 모두: 승인하고 머지하기
1. `main` PR을 먼저 머지하고, 브랜치를 둔 채 `develop` PR을 머지해요. 그다음 브랜치를 지워요.
2. 대표가 태그를 붙여요.
   ```bash
   git switch main
   git pull
   git tag v1.0.1
   git push origin v1.0.1
   ```
3. 다른 조원은 연습한 내용을 정리해요.
   ```bash
   git restore .
   git switch develop
   git pull
   git branch -D hotfix/1.0.1
   ```

## 다 됐는지 확인
- 공개된 페이지에서 조원 2의 **GitHub 보기**를 눌러 열린 주소를 채팅에 올려요.

## 막혔을 때
- **원인을 못 찾겠어요**: `members[0]`은 언제나 첫 번째 조원이에요. 함수가 받은 조원은 괄호 안의 `member`예요.
- **배포했는데 그대로예요**: **Actions**의 배포가 끝났는지 보고 `Ctrl+F5`로 새로고침해요.
- **develop에 합치는 걸 잊었어요**: 다음 릴리스에서 같은 오류가 돌아와요. PR 2를 꼭 머지해요.
