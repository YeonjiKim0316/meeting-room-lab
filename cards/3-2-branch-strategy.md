# 카드 3-2. 브랜치 전략 고르기
> 3일차 2교시 · 예상 시간 15분 · 조 활동

## 목표
- GitHub flow와 Git flow가 어떻게 다른지 말해요.
- 상황에 맞는 전략을 고르고 이유를 한 줄로 써요.

## 시작 전 상태
- 카드 3-1의 조 저장소가 있어요.

## 두 전략 한눈에 보기

**GitHub flow**: `main` 하나에 기능 브랜치를 바로 합쳐요.
```mermaid
gitGraph
  commit
  branch feature/a
  commit
  checkout main
  merge feature/a
  branch feature/b
  commit
  checkout main
  merge feature/b
```

웹 서비스 팀은 이 단순한 방식도 많이 써요. 어제 내 포트폴리오에서 한 것도 GitHub flow예요.

**Git flow**: `develop`에 모았다가 버전을 붙여 `main`으로 내보내요.
```mermaid
gitGraph
  commit
  branch develop
  commit
  branch feature/a
  commit
  checkout develop
  merge feature/a
  branch release/1.0
  commit
  checkout main
  merge release/1.0 tag: "v1.0"
  checkout develop
  merge release/1.0
  checkout main
  branch hotfix/1.0.1
  commit
  checkout main
  merge hotfix/1.0.1 tag: "v1.0.1"
  checkout develop
  merge hotfix/1.0.1
```

| 브랜치 | 어디서 나와요 | 어디로 합쳐요 | 하는 일 |
|---|---|---|---|
| `feature/…` | `develop` | `develop` | 기능 하나 만들기 |
| `release/…` | `develop` | `main`과 `develop` | 내보내기 전 마지막 정리 |
| `hotfix/…` | `main` | `main`과 `develop` | 공개된 버전의 급한 수정 |

## 따라 하기

### 1. 상황 카드 고르기
조에서 상황마다 전략을 고르고 이유를 한 줄로 써요.

| 상황 | 고른 전략 | 이유 |
|---|---|---|
| 하루에도 여러 번 배포하는 사내 웹페이지 |  |  |
| 분기마다 버전을 붙여 고객사에 보내는 프로그램 |  |  |
| 혼자 만드는 포트폴리오 |  |  |
| 이전 버전을 쓰는 고객도 고쳐 줘야 하는 앱 |  |  |

### 2. 다른 조와 비교하기
답이 다른 상황 하나를 골라 이유를 들어 봐요. 정답은 하나가 아니에요.

오늘 우리 조는 "버전을 붙여 내보내는 제품"을 맡았다고 보고 Git flow를 써요. 회사에 가면 그 팀이 어떤 방식을 쓰는지 먼저 물어봐요.

## 다 됐는지 확인
- 네 상황의 선택과 이유를 채팅에 올려요.
