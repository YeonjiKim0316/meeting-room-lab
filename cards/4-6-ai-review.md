# 카드 4-6. 품질 자동화 2: AI 리뷰에 답하기
> 4일차 6교시 · 예상 시간 25분 · 조 활동

## 목표
- PR에 AI 리뷰어(CodeRabbit)를 붙여요.
- AI 의견을 **반영**할지 **그대로 둘지** 사람이 정하고 이유를 남겨요.

## 시작 전 상태
- 저장소가 **Public**이에요.

## 한눈에 보기
```mermaid
flowchart LR
  R["AI 의견"] --> J{"우리 판정"}
  J -- 반영 --> F["고치고 커밋"]
  J -- 그대로 두기 --> T["이유를 답글로"]
```

## 따라 하기

### 1. 조장: CodeRabbit 설치하기
1. https://coderabbit.ai 에서 **Login with GitHub**으로 가입해요.
2. 설치할 곳은 **조직**, 범위는 **Only select repositories → team-portfolio**예요.

한국어로 쉽게 말해 달라는 설정은 `.coderabbit.yaml`에 미리 들어 있어요.

### 2. 조원 1: 리뷰받을 PR 열기
조에서 **하나만** 열어요. 무료 플랜은 시간당 리뷰 수가 적어요.
1. `develop`에서 **Sync Changes** 후 `feature/photo` 브랜치를 만들어요.
2. `index.html`의 `<footer>` 안에 한 줄을 넣어요. 일부러 사진 설명(`alt`)을 뺐어요.
   ```html
   <img src="https://github.com/조장아이디.png" width="40">
   ```
3. 커밋하고 PR을 열어요. 몇 분 뒤 요약과 의견이 달려요. 안 달리면 PR에 댓글로 요청해요.
   ```text
   @coderabbitai review
   ```

   ![CodeRabbit이 단 PR 리뷰: 요약, Walkthrough, 줄별 의견](img/4-6-coderabbit-review.svg)

### 3. 모두: 판정하고 답하기
의견을 나눠 맡아 답글을 달아요.
- **반영**: 고치고 커밋한 뒤 "반영했어요. 사진 설명을 넣었어요"
- **그대로 두기**: "이 부분은 ○○ 때문에 그대로 둘게요"

AI 의견이 모두 맞지는 않아요. **그대로 두기**를 하나 이상 찾아봐요.

### 4. 머지하기
검사가 초록이고 사람이 승인하면 머지해요. AI가 괜찮다고 해도 승인은 사람이 해요.

## 다 됐는지 확인
- 답글이 달린 PR 주소를 채팅에 올려요.

## 막혔을 때
- **리뷰가 안 달려요**: 조직에 설치했는지, 저장소를 골랐는지 봐요. 한도에 걸렸다는 답이 오면 다른 조 PR을 함께 봐요.
- **리뷰가 영어예요**: PR에 `@coderabbitai full review`를 써요.

CodeRabbit은 코드를 외부 서비스로 보내요. 회사 코드가 있는 저장소에는 팀의 허락 없이 설치하지 않아요.
