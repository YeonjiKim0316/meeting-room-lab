# 카드 3-8. v1.0 릴리스와 자동 배포
> 3일차 8교시 · 예상 시간 30분 · 조 활동

## 목표
- `release/1.0`을 `main`과 `develop`에 합치고 `v1.0` 태그를 붙여요.
- `main`에 합치면 페이지가 저절로 공개되게 해요.

## 시작 전 상태
- 스프린트 PR이 `develop`에 머지됐어요. 못 끝낸 이슈는 다음 버전으로 남겨도 돼요.
- 역할을 정해요. 2~3명이면 남는 역할을 나눠 맡아요.

| 역할 | 하는 일 |
|---|---|
| 조장 | Pages 설정, 태그 |
| 조원 1 | 릴리스 브랜치 |
| 조원 2 | PR 두 개 |
| 조원 3 | 릴리스 노트 |

## 한눈에 보기
```mermaid
flowchart LR
  D["develop"] --> R["release/1.0"]
  R -- "PR 1" --> M["main"] --> T["태그 v1.0"]
  R -- "PR 2" --> D2["develop"]
  M -- "Actions" --> P["Pages 공개"]
```

## 따라 하기

### 1. 조장: Pages 준비하기
**Settings → Pages → Source**를 **GitHub Actions**로 바꿔요.

### 2. 조원 1: 릴리스 브랜치 만들기
```bash
git switch develop
git pull
git switch -c release/1.0
git mv starter/.github/workflows/pages.yml .github/workflows/pages.yml
```
`index.html` 아래쪽의 `v0.9`를 `v1.0`으로 바꿔요.
```bash
git add .
git commit -m "버전 v1.0과 자동 배포"
git push -u origin release/1.0
```

### 3. 조원 2: PR 두 개 열기
| PR | base | compare | 제목 |
|---|---|---|---|
| 1 | `main` | `release/1.0` | `릴리스 v1.0` |
| 2 | `develop` | `release/1.0` | `v1.0 내용을 develop에 반영` |

### 4. 모두: 승인하고 머지하기
1. PR 1을 승인하고 **Create a merge commit**으로 머지해요. **브랜치는 아직 지우지 않아요.**
2. PR 2도 승인하고 머지한 뒤 **Delete branch**를 눌러요.

### 5. 조장과 조원 3: 태그와 릴리스 노트
조장이 태그를 붙여요.
```bash
git switch main
git pull
git tag v1.0
git push origin v1.0
```
조원 3은 저장소 **Releases → Draft a new release**에서 `v1.0`을 고르고 **Generate release notes**를 눌러요. 맨 위에 "이번 버전에서 달라진 점"을 한 줄 쓰고 **Publish release**를 눌러요.

### 6. 모두: 공개된 페이지 보기
**Actions**의 **웹페이지 배포**가 초록이면 `https://조직이름.github.io/team-portfolio/`을 열어요. 조원 카드와 아래쪽의 `v1.0`이 보이면 성공이에요.

## 다 됐는지 확인
- 조 포트폴리오 주소와 Release 주소를 채팅에 올려요.

## 막혔을 때
- **`Branch "main" is not allowed to deploy to github-pages`**: **Settings → Environments → github-pages → Deployment branches**에 `main`을 추가하고, 실패한 실행에서 **Re-run jobs**를 눌러요.
- **배포가 실패하고 Pages 이야기가 나와요**: 1번의 Source를 바꾸고 **Re-run jobs**를 눌러요.
- **PR 2를 열 수 없어요**: `release/1.0`을 지웠어요. 머지된 PR 1 화면에서 **Restore branch**를 눌러요.
- **`git switch main`이 안 돼요**: 고치던 파일을 커밋하거나 되돌려요.
