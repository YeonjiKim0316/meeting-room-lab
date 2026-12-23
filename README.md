# 조 포트폴리오

조원의 소개를 모아 이틀 동안 함께 키우는 실습 저장소예요. 1차에서 만든 내 포트폴리오를 조 사이트로 모아요.

```mermaid
flowchart LR
  I["이슈"] --> F["feature 브랜치"] --> P["PR + 자동 검사"] --> D["develop"] --> M["main · 공개"]
```

## 실습 카드

카드는 [cards 폴더](cards/README.md)에 있어요. 3일차는 [카드 3-1](cards/3-1-team-repo.md)부터 시작해요. 버튼이나 명령이 헷갈리면 [한 장 요약표](cards/cheatsheet.md)를 봐요.

## 시작하기

1. **Use this template → Create a new repository**를 눌러요.
2. **Owner**는 조 조직, **Public**으로 만들어요.
3. VS Code로 저장소를 받고 `index.html`을 더블클릭하면 페이지가 열려요.

## 테스트

Node.js LTS가 필요해요. 설치할 패키지는 없어요.

```bash
npm test
```

처음에는 통과 6개, 건너뜀 4개예요. 건너뛴 4개는 3일차에 조원 소개를 채우면 저절로 켜져요.

## 파일

| 파일 | 하는 일 |
|---|---|
| `index.html` | 뼈대 |
| `app.css` | 색과 모양 |
| `app.js` | 조원 소개와 기능 |
| `test/` | 자동 검사 |
| `docs/issues.md` | 만들 기능 목록 |
| `cards/` | 실습 카드 |
| `.github/` | 이슈·PR 양식과 자동 검사 |
| `starter/` | 3일차 8교시에 옮길 배포 파일 |

누구나 볼 수 있는 저장소예요. 전화번호, 집 주소, 메일 주소, 회사 코드, 고객 정보, 비밀번호는 올리지 않아요.
