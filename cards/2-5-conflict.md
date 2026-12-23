# 카드 2-5. 충돌 해결
> 2일차 5교시 · 예상 시간 25분 · 짝 활동

## 목표
- 짝과 같은 줄을 고쳐 일부러 충돌을 만들어요.
- VS Code의 버튼으로 어느 쪽을 남길지 골라 해결해요.

## 시작 전 상태
- **A의 저장소**에서 해요. A는 `github-lesson`, B는 카드 2-4에서 받은 `github-lesson-1` 폴더를 열어요.
- 둘 다 `main`에서 **Sync Changes**를 눌렀어요.

## 충돌이 생기는 순서
```mermaid
sequenceDiagram
  participant A
  participant G as GitHub main
  participant B
  Note over A,B: 둘 다 team.md의 같은 줄을 고침
  A->>G: PR 머지 (성공)
  B->>G: PR (충돌!)
  G->>B: main을 내 브랜치로 가져오기
  Note over B: 어느 쪽을 남길지 고르기
  B->>G: 다시 올리고 머지
```
충돌은 고장이 아니에요. "둘 중 무엇이 맞는지 사람이 정해 주세요"라는 뜻이에요.

## 따라 하기

### 1. 둘 다: 같은 줄 고치기
1. A는 `feature/team-a`, B는 `feature/team-b` 브랜치를 만들어요.
2. `team.md`의 `조 이름:` 줄을 서로 다르게 고치고 커밋한 뒤 **Publish Branch**를 눌러요.
3. 각자 PR을 열어요.

### 2. A의 PR 먼저 머지하기
B가 승인하고 A가 머지해요. B의 PR을 새로고침하면 `This branch has conflicts that must be resolved`가 나와요.

### 3. B: main을 내 브랜치로 가져오기
A는 화면을 함께 봐요.
1. VS Code 왼쪽 아래가 `feature/team-b`인지 봐요.
2. **Source Control** 위쪽 **⋯ → Pull, Push → Fetch**를 눌러요.
3. **⋯ → Branch → Merge...**에서 `origin/main`을 골라요. `team.md`가 **Merge Changes**에 나와요.

### 4. B: 어느 쪽을 남길지 고르기
`team.md`를 열면 두 내용이 위아래로 보여요.
1. 짝과 의논해 이름을 하나로 정해요.
2. **Accept Current Change**(내 것), **Accept Incoming Change**(받아 온 것), **Accept Both Changes** 중 하나를 눌러요.

   ![VS Code 충돌 화면: Accept Current, Incoming, Both 버튼](img/09-conflict-vscode.svg)
3. `<<<<<<<`, `=======`, `>>>>>>>` 줄이 남지 않았는지 보고 저장해요.

### 5. B: 마무리하기
1. **+**로 담고 **Commit → Sync Changes**를 눌러요. 메시지는 미리 쓰여 있어요.
2. PR에서 충돌 안내가 사라졌는지 보고, A가 승인하면 머지해요.
3. 둘 다 `main`에서 **Sync Changes**로 받아 조 이름을 확인해요.

## 짝이 없을 때
내 저장소에서 `feature/team-a`와 `feature/team-b`를 모두 `main`에서 만들어 혼자 해요. 승인은 건너뛰어요.

## 다 됐는지 확인
- 충돌을 해결하고 머지한 PR 주소를 채팅에 올려요.

## 막혔을 때
- **충돌이 안 나요**: 같은 줄을 고쳤는지, 두 브랜치를 모두 `main`에서 만들었는지 봐요.
- **Accept 버튼이 안 보여요**: 남길 줄만 두고 나머지와 표시 줄을 직접 지워도 돼요.
- **표시 줄을 지우지 않고 커밋했어요**: 줄을 지우고 다시 커밋해요.
- **그만두고 싶어요**: **⋯ → Branch → Abort Merge**가 있으면 눌러요. 없으면 터미널에서 `git merge --abort`를 쳐요.
- **VS Code로 하기 어려워요**: PR의 **Resolve conflicts** 버튼으로 GitHub 화면에서 고쳐도 돼요.
