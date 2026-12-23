# 카드 2-2. 브랜치 만들기
> 2일차 2교시 · 예상 시간 20분

## 목표
- 할 일을 이슈로 적고, 브랜치에서 따로 작업해요.
- 브랜치를 바꾸면 파일 내용도 바뀌는 것을 눈으로 봐요.

## 시작 전 상태
- VS Code로 `github-lesson`을 열었고 **Changes**가 비어 있어요.

## 브랜치
브랜치는 `main`을 건드리지 않고 따로 작업하는 길이에요.
```mermaid
gitGraph
  commit
  commit
  branch feature/hobby
  commit id: "취미 추가"
  checkout main
  merge feature/hobby
```
이름은 `feature/하는-일`처럼 지어요. 띄어쓰기는 쓰지 않아요.

## 따라 하기

### 1. 할 일을 이슈로 적기
GitHub **Issues → New issue**에서 만들어요.
- 제목: `좋아하는 것에 취미 추가하기`
- 본문: 넣고 싶은 취미 한두 가지
- 오른쪽 **Assignees**: 나

이슈 번호(예: `#2`)를 기억해요.

### 2. 브랜치 만들기
1. VS Code에서 **Sync Changes**(또는 아래쪽 화살표 두 개)로 `main`을 최신으로 만들어요.
2. 왼쪽 아래 `main`을 누르고 **Create new branch...**를 골라요.
3. `feature/hobby`를 쓰고 Enter를 눌러요. 왼쪽 아래 이름이 `feature/hobby`로 바뀌어요.

### 3. 고치고 커밋하기
1. `app.js`의 `likes`에 취미를 넣어요. 한 줄을 복사하거나 Copilot에게 부탁해요.
2. 담고 `좋아하는 것에 취미 추가`로 커밋해요.

### 4. 브랜치 오가기
1. 왼쪽 아래 이름을 누르고 `main`을 골라요. `app.js`에 방금 쓴 줄이 없어요.
2. 다시 `feature/hobby`를 골라요. 줄이 돌아와요.

### 5. 올리기
**Publish Branch**를 눌러요. GitHub 저장소의 브랜치 목록에 `feature/hobby`가 보이면 성공이에요. 합치기는 다음 교시에 PR로 해요.

## 다 됐는지 확인
- 브랜치 목록에 `feature/hobby`가 보이는 GitHub 화면을 채팅에 올려요.

## 막혔을 때
- **브랜치를 바꿀 수 없대요**: 커밋하지 않은 변경이 있어요. 커밋하거나 **↶**로 되돌려요.
- **`main`에서 커밋해 버렸어요**: 아직 올리지 않았으면 그 자리에서 브랜치를 새로 만들어요. 커밋이 따라와요.
- **브랜치가 GitHub에 안 보여요**: **Publish Branch**를 눌렀는지 봐요.
