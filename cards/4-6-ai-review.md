# 카드 4-6. 품질 자동화 2: AI 리뷰 판정하기
> 4일차 6교시 · 예상 시간 25분 · 조 활동

## 목표
- PR에 AI 리뷰어(CodeRabbit)를 붙여요.
- AI 의견을 반영, 반박, 보류로 판정하고 이유를 남겨요.

## 시작 전 상태
- 카드 4-5의 규칙이 켜져 있어요.
- 저장소가 **Public**이에요.

## 한눈에 보기
```mermaid
flowchart LR
  R["AI 의견"] --> J{"우리 판정"}
  J -- 반영 --> F["고치고 커밋"]
  J -- 반박 --> T["이유를 답글로"]
  J -- 보류 --> I["이슈로 남김"]
```

## 따라 하기

### 1. 조장: CodeRabbit 설치하기
1. https://coderabbit.ai 에서 **Login with GitHub**으로 가입해요.
2. 설치할 곳은 **조직**, 범위는 **Only select repositories → team-portfolio**이에요.

### 2. 조원 1: 설정 파일 옮기기
```bash
git switch develop
git pull
git switch -c feature/ai-review
git mv starter/.coderabbit.yaml .coderabbit.yaml
git mv starter/.github/dependabot.yml .github/dependabot.yml
git commit -m "CodeRabbit과 Dependabot 설정 추가"
git push -u origin feature/ai-review
```
PR을 승인하고 머지해요.

### 3. 조원 2: 리뷰받을 PR 열기
조에서 **하나만** 열어요. 무료 플랜은 시간당 리뷰 수가 적어요.
```bash
git switch develop
git pull
git switch -c feature/photo
```
`index.html`의 `<footer>` 안에 한 줄을 넣고 커밋, push, PR까지 해요. 일부러 `alt`를 뺐어요.
```html
<img src="https://github.com/조장아이디.png" width="40">
```

### 4. 조원 2: 리뷰 요청하기
PR 댓글로 요청해요.
```text
@coderabbitai review
```
몇 분 뒤 요약과 줄별 의견이 달려요.

![CodeRabbit이 단 PR 리뷰: 요약, Walkthrough, 줄별 의견](img/4-6-coderabbit-review.svg)

### 5. 모두: 판정하기
의견을 나눠 맡아 답글을 달아요. 조에서 **반박이나 보류를 하나 이상** 찾아봐요.
- **반영**: 고치고 커밋한 뒤 "반영했어요. alt 추가"
- **반박**: "이 부분은 ○○ 때문에 그대로 둘게요"
- **보류**: "이번 PR 범위가 아니라서 이슈 #○로 남겨요"

답글을 단 의견은 **Resolve conversation**을 눌러요. 검사와 승인까지 끝나면 머지해요.

### 6. 조장: Dependabot 켜기
**Settings → Advanced Security**에서 **Dependabot security updates**를 **Enable**해요.

![저장소 보안 설정에서 Dependabot security updates 켜기](img/4-6-dependabot.svg)

## 다 됐는지 확인
- 판정 답글이 달린 PR 주소를 채팅에 올려요.

## 막혔을 때
- **리뷰가 안 달려요**: 조직에 설치했는지, 저장소를 골랐는지 봐요. 한도에 걸렸다는 답이 오면 다른 조 PR을 함께 봐요.
- **머지가 막혀요**: 해결하지 않은 대화가 있어요. **Files changed**에서 **Resolve conversation**을 눌러요.
- **리뷰가 영어예요**: `.coderabbit.yaml`이 `develop`에 있는지 보고 `@coderabbitai full review`를 써요.

CodeRabbit은 코드를 외부 서비스로 보내요. 회사 코드가 있는 저장소에는 팀의 허락 없이 설치하지 않아요.
