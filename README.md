# 회의실 예약 페이지

조원과 함께 이틀 동안 키우는 실습 저장소예요. 가상의 회사 "한빛상사"의 회의실을 예약해요.

```mermaid
flowchart LR
  I["이슈"] --> F["feature 브랜치"] --> P["PR + 자동 검사"] --> D["develop"] --> R["release"] --> M["main · 공개"]
```

## 실습 카드

카드는 [cards 폴더](cards/README.md)에 있어요. 3일차는 [카드 3-1](cards/3-1-team-repo.md)부터 시작해요. 명령이 헷갈리면 [한 장 요약표](cards/cheatsheet.md)를 봐요.

## 시작하기

1. **Use this template → Create a new repository**를 누르고 **Include all branches**를 체크해요.
2. **Owner**는 조 조직, **Public**으로 만들어요.
3. 저장소를 clone하고 `index.html`을 더블클릭하면 페이지가 열려요.

## 테스트

Node.js LTS가 필요해요. 설치할 패키지는 없어요.

```bash
npm test
```

처음에는 통과 6개, 건너뜀 4개예요. 건너뛴 4개는 3일차에 채워요.

## 파일

| 파일 | 하는 일 |
|---|---|
| `index.html`, `style.css` | 화면 |
| `src/reservation.js` | 예약 규칙 함수 |
| `src/app.js` | 화면과 함수를 이어 줘요 |
| `test/` | 자동 검사 |
| `docs/issues.md` | 만들 기능 목록 |
| `cards/` | 실습 카드 |
| `starter/` | 수업 중에 제자리로 옮길 설정 파일 |

## 늦었을 때 따라잡기

**나만 늦었으면** 조원이 이미 합쳐 둔 것을 받으면 돼요.

```bash
git switch develop
git pull
```

**조 전체가 늦었으면** 한 사람이 `done/` 브랜치의 완성본을 가져와 PR로 합쳐요. 카드 3-3까지는 직접 해서 `develop`이 있어야 해요.

| 브랜치 | 여기까지 끝난 상태 |
|---|---|
| `done/3-6-ci` | 3일차 6교시: 테스트 자동 실행 |
| `done/3-8-v1.0` | 3일차 8교시: v1.0과 자동 배포 |
| `done/4-1-hotfix` | 4일차 1교시: v1.0.1 |
| `done/4-4-ai-feature` | 4일차 4교시: AI와 만든 규칙 |
| `done/4-6-quality` | 4일차 6교시: 품질 자동화 |
| `done/4-7-v1.1` | 4일차 7교시: v1.1 |

먼저 하던 작업을 커밋하고, 필요한 브랜치 이름으로 바꿔서 해요.

```bash
git switch develop
git pull
git switch -c catch-up
git fetch origin
git checkout origin/done/3-6-ci -- .
git commit -m "3일차 6교시 상태로 맞추기"
git push -u origin catch-up
```

1. `done/4-6-quality`나 `done/4-7-v1.1`이면 올리기 전에 `.github/CODEOWNERS`의 `@조원1 @조원2`를 조원 아이디로 바꿔 커밋해요.
2. PR(base `develop`)을 열고, 다른 조원이 승인하면 머지해요.
3. `done/3-8-v1.0`부터는 같은 브랜치로 PR(base `main`)도 열어 머지해요.
4. 모두 `git switch develop`, `git pull`로 받아요. `catch-up` 브랜치는 지워요.

`done/` 브랜치가 없으면 원본에서 가져와요.

```bash
git fetch https://github.com/YeonjiKim0316/meeting-room-lab.git done/3-6-ci
git checkout FETCH_HEAD -- .
```

회사 코드, 고객 정보, 비밀번호는 이 저장소에 올리지 않아요.
