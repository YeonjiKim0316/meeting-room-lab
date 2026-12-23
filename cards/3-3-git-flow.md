# 카드 3-3. Git flow 시작하기
> 3일차 3교시 · 예상 시간 20분 · 조 활동

## 목표
- `develop` 브랜치를 만들고 기본 브랜치로 정해요.
- `main`과 `develop`에 직접 push하지 못하게 막아요.

## 시작 전 상태
- 카드 3-1의 `team-portfolio`를 조원 모두 clone했어요.

## 한눈에 보기
```mermaid
flowchart LR
  F["feature/…"] -- "PR + 승인 1명" --> D["develop"]
  X["직접 push"] -. "거절" .-> D
```

## 따라 하기

### 1. 조장: develop 만들기
VS Code에서 `team-portfolio`를 열고 왼쪽 아래 `main` → **Create new branch...** → `develop` → **Publish Branch**를 눌러요.

### 2. 조장: 기본 브랜치를 develop으로 바꾸기
**Settings → General → Default branch**의 양방향 화살표에서 `develop`을 골라요. 이제 새 PR이 `develop`을 향해요.

![저장소 설정에서 기본 브랜치를 develop으로 바꾸기](img/3-3-default-branch.svg)

### 3. 조장: 보호 규칙 만들기
**Settings → Rules → Rulesets → New ruleset → New branch ruleset**에서 이렇게 채워요.
- **Ruleset Name**: `main, develop 보호`, **Enforcement status**: **Active**
- **Add target → Include by pattern**으로 `main`과 `develop`을 하나씩 넣어요.
- **Require a pull request before merging** 체크, **Required approvals**는 `1`
- 이미 켜져 있는 **Restrict deletions**와 **Block force pushes**는 그대로 둬요.
- **Create**를 눌러요.

### 4. 모두: 막히는지 확인하기
VS Code 터미널에서 빈 커밋을 올려 봐요.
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

### 5. 모두: 정리하기
VS Code 왼쪽 아래가 `develop`인지 봐요. 앞으로 모든 작업은 `develop`에서 브랜치를 만들어 시작해요.

## 다 됐는지 확인
- 4번의 거절 메시지 캡처를 채팅에 올려요.

## 막혔을 때
- **`reset --hard`가 걱정돼요**: 커밋하지 않은 내용도 지워져요. `git status`가 깨끗할 때만 해요.
- **push가 거절되지 않았어요**: 규칙이 **Active**인지, 대상에 `develop`이 있는지 조장이 확인해요.
