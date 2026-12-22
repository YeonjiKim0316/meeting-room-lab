# 카드 4-1. hotfix로 급한 오류 고치기
> 4일차 1교시 · 예상 시간 25분 · 조 활동

## 목표
- 공개된 버전의 오류를 `main`에서 바로 고쳐 내보내요.
- 고친 내용을 `main`과 `develop` 모두에 합쳐요.

## 시작 전 상태
- `v1.0`이 공개됐어요(카드 3-8). 늦었으면 README의 따라잡기로 맞춰요.

## 들어온 신고
> "소회의실을 10시부터 11시까지 예약했더니, 11시부터 12시까지는 아무도 예약을 못 해요."

```mermaid
flowchart LR
  M["main v1.0"] --> H["hotfix/1.0.1"]
  H -- "PR 1" --> M2["main v1.0.1"]
  H -- "PR 2" --> D["develop"]
```

## 따라 하기

### 1. 모두: 오류를 눈으로 보기
페이지에서 신고 내용대로 예약 두 개를 넣어요. 테스트가 모두 초록이었는데 왜 못 잡았을지 이야기해요.

### 2. 모두: 테스트로 먼저 잡기
브랜치는 `develop`이 아니라 **`main`에서** 만들어요.
```bash
git switch main
git pull
git switch -c hotfix/1.0.1
```
`test/basic.test.js` 맨 아래에 붙여 넣고 `npm test`를 돌려요. 새 테스트만 실패해야 해요.
```js
test("11시에 끝나는 예약과 11시에 시작하는 예약은 겹치지 않는다", () => {
  assert.equal(isOverlapping(morning, { start: "11:00", end: "12:00" }), false);
});
```

### 3. 모두: 고치기
`src/reservation.js`의 `isOverlapping`에서 원인을 찾아요. 딱 같은 시각을 어떻게 비교하는지 봐요. 모두 통과하면 화면에서도 확인해요.

### 4. 대표 1명: 올리기
`index.html`의 버전을 `v1.0.1`로 바꾸고 올려요.
```bash
git add src test index.html
git commit -m "이어지는 예약이 막히던 오류 수정"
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
- 공개 페이지에서 11:00~12:00 예약이 들어간 캡처를 채팅에 올려요.

## 막혔을 때
- **원인을 못 찾겠어요**: 11시 = 11시일 때 `<=`는 참이에요. 겹침이라고 봐야 할까요?
- **배포했는데 그대로예요**: **Actions**의 배포가 끝났는지 보고 `Ctrl+F5`로 새로고침해요.
- **develop에 합치는 걸 잊었어요**: 다음 릴리스에서 같은 오류가 돌아와요. PR 2를 꼭 머지해요.
