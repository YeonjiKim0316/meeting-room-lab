# 카드 3-3. Git flow 시작하기
> 3일차 3교시 · 예상 시간 25분 · 조 활동

## 목표
- `develop` 브랜치를 만들고 기능 브랜치를 PR로 합쳐요.
- `main`과 `develop`에 직접 push하지 못하게 막아요.

## 시작 전 상태
- 카드 3-1의 `team-portfolio`을 조원 모두 clone했어요.

## 한눈에 보기
```mermaid
flowchart LR
  F["feature/…"] -- "PR + 승인 1명" --> D["develop"]
  X["직접 push"] -. "거절" .-> D
```

## 따라 하기

### 1. 조장: develop 만들기
```bash
git switch main
git pull
git switch -c develop
git push -u origin develop
```

### 2. 조장: 기본 브랜치를 develop으로 바꾸기
**Settings → General → Default branch**의 양방향 화살표에서 `develop`을 골라요. 이제 새 PR이 `develop`을 향해요.

![저장소 설정에서 기본 브랜치를 develop으로 바꾸기](img/3-3-default-branch.svg)

### 3. 조장: 보호 규칙 만들기
**Settings → Rules → Rulesets → New ruleset → New branch ruleset**에서 이렇게 채워요.
- **Ruleset Name**: `main, develop 보호`, **Enforcement status**: **Active**
- **Add target → Include by pattern**으로 `main`과 `develop`을 하나씩 넣어요.
- **Require a pull request before merging** 체크, **Required approvals**는 `1`
- **Create**를 눌러요.

### 4. 모두: 막히는지 확인하기
```bash
git fetch
git switch develop
git commit --allow-empty -m "막히는지 실험"
git push
```
`push declined due to repository rule violations`가 나오면 성공이에요. 실험 커밋은 지워요.
```bash
git reset --hard origin/develop
```

### 5. 모두: 기능 브랜치로 합치기
1. 조에서 지키고 싶은 협업 약속을 각자 한 줄씩 써요. 4일차에 AI 규칙과 사이트 내용으로 다시 써요.
   ```bash
   git switch -c feature/promise-내아이디
   mkdir -p promises
   echo "- 리뷰는 하루 안에 달아요" > promises/내아이디.md
   git add promises
   git commit -m "협업 약속 추가: 내아이디"
   git push -u origin feature/promise-내아이디
   ```
2. PR의 **base가 `develop`** 인지 보고 만들어요.
3. 다른 조원의 PR을 하나씩 승인하고 머지한 뒤 **Delete branch**를 눌러요.
4. 모두 최신으로 받아요.
   ```bash
   git switch develop
   git pull
   git branch -d feature/promise-내아이디
   ```

## 다 됐는지 확인
- 4번의 거절 메시지 캡처와 머지된 PR 주소를 채팅에 올려요.

## 막혔을 때
- **`reset --hard`가 걱정돼요**: 커밋하지 않은 내용도 지워져요. `git status`가 깨끗할 때만 해요.
- **push가 거절되지 않았어요**: 규칙이 **Active**인지, 대상에 `develop`이 있는지 조장이 확인해요.
- **PR이 `main`을 향해요**: PR 제목 옆 **Edit**에서 base를 `develop`으로 바꿔요.
- **승인할 수 없어요**: 내가 연 PR은 다른 조원이 승인해요.
