# 카드 3-8. v1.0 릴리스와 자동 배포
> 3일차 8교시 · 예상 시간 30분 · 조 활동

## 목표
- `develop`에 모은 것을 `main`으로 내보내고 `v1.0`을 붙여요.
- `main`에 합치면 페이지가 저절로 공개되게 해요.

## 시작 전 상태
- 스프린트 PR이 `develop`에 머지됐어요. 못 끝낸 이슈는 다음 버전으로 남겨도 돼요.
- 역할을 정해요. 2~3명이면 나눠 맡아요.

| 역할 | 하는 일 |
|---|---|
| 조장 | Pages 설정 |
| 조원 1 | 내보낼 준비 PR |
| 조원 2 | 릴리스 PR |
| 조원 3 | 릴리스 노트 |

## 한눈에 보기
```mermaid
flowchart LR
  D["develop"] -- "릴리스 PR" --> M["main"] -- "Actions" --> P["Pages 공개"]
  M --> T["Release v1.0"]
```
큰 팀은 `develop`과 `main` 사이에 `release` 브랜치를 두고 마지막 점검을 해요(카드 3-2의 그림). 우리는 바로 내보내요.

## 따라 하기

### 1. 조장: Pages 준비하기
1. **Settings → Pages → Source**를 **GitHub Actions**로 바꿔요.
2. **Settings → Environments**에 `github-pages`가 있으면 눌러서 **Deployment branches and tags**에 `main` 규칙을 추가해요(**Add deployment branch or tag rule**). `main`에서 공개할 수 있게 허락하는 거예요.

### 2. 조원 1: 내보낼 준비하기
1. `develop`에서 **Sync Changes** 후 `feature/v1.0` 브랜치를 만들어요.
2. VS Code 탐색기에서 `starter` 폴더의 `pages.yml`을 `.github/workflows` 폴더로 끌어다 놓아요.
3. `index.html` 아래쪽의 `v0.9`를 `v1.0`으로 바꿔요.
4. 바뀐 것을 모두 담고 `v1.0 내보낼 준비`로 커밋해 PR(base `develop`)을 열어요. 승인받고 머지해요.

### 3. 조원 2: 릴리스 PR 열기
1. GitHub **Pull requests → New pull request**에서 base는 `main`, compare는 `develop`을 골라요.
2. 제목은 `릴리스 v1.0`이에요. 이번 버전에 들어간 것이 모두 보여요.
3. 다른 조원이 승인하면 머지해요. `develop`은 계속 쓰니 지우지 않아요.

### 4. 모두: 공개된 페이지 보기
**Actions**의 **웹페이지 배포**가 초록이면 `https://조직이름.github.io/team-portfolio/`을 열어요. 조원 카드와 아래쪽의 `v1.0`이 보이면 성공이에요.

### 5. 조원 3: 릴리스 노트 쓰기
1. 저장소 첫 화면 오른쪽 **Releases → Create a new release**를 눌러요.
2. 태그 칸에 `v1.0`을 쓰고 새로 만들기를 골라요. **Target은 `main`**으로 바꿔요.
3. **Generate release notes**를 눌러요. 우리가 머지한 PR이 저절로 정리돼요.
4. 맨 위에 "이번 버전에서 달라진 점"을 한 줄 쓰고 **Publish release**를 눌러요.

## 다 됐는지 확인
- 조 포트폴리오 주소와 Release 주소를 채팅에 올려요.

## 막혔을 때
- **`Branch "main" is not allowed to deploy to github-pages`**: 1번의 2를 하고, 실패한 실행에서 **Re-run jobs**를 눌러요.
- **배포가 실패하고 Pages 이야기가 나와요**: 1번의 Source를 바꾸고 **Re-run jobs**를 눌러요.
- **배포 실행이 없어요**: `main`의 `.github/workflows`에 `pages.yml`이 있는지 봐요. 없으면 2번 PR이 머지되기 전에 릴리스 PR을 머지한 거예요. 릴리스 PR을 한 번 더 열어요.
