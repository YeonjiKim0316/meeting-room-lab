# 카드 2-2. 이슈로 TIL 남기기
> 2일차 2교시 · 예상 시간 20분

## 목표
- 라벨을 만들고, 이슈(Issue)로 오늘 배운 것(TIL, Today I Learned)을 기록해요.
- 이슈 본문에 Mermaid로 그림을 그려요.
- AI로 글을 다듬을 때 지킬 점을 알아요.

## 시작 전 상태
- 내 `github-lesson` 저장소가 있어요.

## 한눈에 보기
```mermaid
flowchart TD
  A["TIL 라벨 만들기"] --> B["New issue<br/>제목: TIL 날짜 주제"] --> C["본문 붙여 넣기<br/>(mermaid 그림 포함)"] --> D["Labels: TIL<br/>Submit"] --> E["댓글로<br/>더 알고 싶은 것"]
```

## 따라 하기
1. **Issues** 탭 → **Labels** → **New label**에서 이름 `TIL`, 설명 `오늘 배운 것`(색은 마음대로)으로 라벨을 만들어요.
2. **Issues → New issue**를 눌러요.
3. 제목: `TIL 1/○ Git 이틀째`
4. 아래를 복사해 본문에 붙이고 내용만 바꿔요.
   ````markdown
   ## 오늘 배운 것
   - 커밋은 변경을 상자에 담아 쌓는 일이다
   - `git status`로 지금 상태를 자주 본다

   ## 헷갈렸던 것
   - fetch와 pull의 차이

   ## 그림으로 정리
   ```mermaid
   flowchart LR
     A[작업 디렉터리] -- git add --> B[스테이징]
     B -- git commit --> C[로컬 저장소]
     C -- git push --> D[GitHub]
     D -- git pull --> A
   ```
   ````
5. 오른쪽 **Labels**에서 `TIL`을 고르고 **Submit new issue**를 눌러요.

   ![새 이슈 화면: 제목, 본문, 오른쪽 Labels, 제출 버튼](img/06-new-issue.svg)
6. 그림이 그려졌는지 확인해요. 안 그려지면 ```` ```mermaid ```` 철자를 봐요.
7. 댓글로 "다음에 더 알고 싶은 것"을 한 줄 남겨요.
8. (선택) ChatGPT나 Claude 같은 AI에게 TIL 문장을 다듬어 달라고 해요.
   - 회사 이름, 고객 정보, 비밀번호는 넣지 않아요.
   - 고친 글이 내가 이해한 것과 맞는지 읽고 올려요.

## 다 됐는지 확인
- TIL 이슈 주소를 채팅에 올려요.

## 막혔을 때
- **Issues 탭이 안 보여요**: **Settings → General → Features**에서 **Issues**를 체크해요.
- **그림 대신 글자가 보여요**: 백틱 3개와 `mermaid` 사이에 띄어쓰기가 없어야 해요. **Preview**로 확인해요.
- **한글을 넣었더니 오류가 나요**: `A["작업 디렉터리"]`처럼 큰따옴표로 감싸요.
- **라벨을 잘못 만들었어요**: **Labels** 화면에서 **Edit**이나 **Delete**를 써요.
