# 카드 1-2. Markdown으로 내 repo 꾸미기
> 1일차 2교시 · 예상 시간 20분

## 목표
- Markdown 문법으로 글을 꾸며요.
- 아이디와 같은 이름의 저장소(repository, 줄여서 repo)로 프로필 첫 화면을 꾸며요.
- 강사 템플릿으로 내 공개 저장소를 만들고, README.md에 자기소개를 써서 커밋해요. 2일차에 이 내용이 포트폴리오 사이트가 돼요.

## 시작 전 상태
- 카드 0을 마쳐서 GitHub에 로그인할 수 있어요.

## 한눈에 보기
```mermaid
flowchart TB
  subgraph A["A. 프로필 README"]
    direction TB
    A1["저장소 이름 = 내아이디"] --> A2["README.md 고치기"] --> A3["github.com/내아이디<br/>첫 화면에 보여요"]
  end
  subgraph B["B. 연습용 저장소"]
    direction TB
    B1["강사 템플릿<br/>Use this template"] --> B2["내아이디/github-lesson"] --> B3["웹에서 README<br/>고쳐 커밋"]
  end
  A ~~~ B
```

## Markdown 문법표
| 하고 싶은 것 | 이렇게 써요 | 이렇게 보여요 |
|---|---|---|
| 제목 | `# 큰 제목` / `## 중간 제목` | 큰 글씨 |
| 굵게 | `**굵은 글씨**` | **굵은 글씨** |
| 목록 | `- 사과` | 점 목록 |
| 번호 목록 | `1. 첫째` | 번호 목록 |
| 링크 | `[GitHub](https://github.com)` | 누르면 이동 |
| 이미지 | `![설명](이미지주소)` | 그림 |
| 체크박스 | `- [ ] 할 일` / `- [x] 끝낸 일` | 체크 목록 |
| 인용 | `> 마음에 드는 말` | 세로줄 글 |
| 가로줄 | `---` | 구분선 |
| 표, 코드 블록 | 아래 예시 | 칸 나뉜 표, 회색 코드 상자 |

````markdown
| 이름 | 좋아하는 것 |
|---|---|
| 길동 | 산책 |

```bash
git --version
```
````

- 표는 첫 줄 아래에 `|---|---|` 줄이 꼭 있어야 해요.
- 코드 블록은 백틱(`` ` ``, 숫자 1 왼쪽 키) 세 개로 감싸고, 위쪽 줄에 `bash` 같은 언어 이름을 붙일 수 있어요.

## 따라 하기

### A. 프로필 README 만들기
아이디와 똑같은 이름의 저장소에 README를 쓰면 프로필 첫 화면에 나와요.

1. **+** → **New repository** 를 눌러요.
2. **Repository name** 에 내 아이디를 대소문자까지 똑같이 써요. "You found a secret!" 안내가 보이면 제대로 된 거예요.
3. **Public** 과 **Add a README file** 을 고르고 **Create repository** 를 눌러요.

   ![새 저장소 만들기 화면: 이름, Public, README 추가, 만들기 버튼](img/01-new-repo.svg)
4. README.md의 연필 아이콘(**Edit this file**)을 눌러요.

   ![README 편집 화면: Edit와 Preview 탭, Commit changes 버튼](img/01-edit-readme.svg)
5. 아래 내용을 붙여 넣고 `내아이디`와 `○○○`를 내 것으로 바꿔요.

```markdown
# 안녕하세요, ○○○입니다

![내 프로필 사진](https://github.com/내아이디.png?size=120)

> 천천히, 꾸준히 배우는 중이에요.

## 저는 이런 사람이에요
- 관심 있는 분야: 웹 만들기
- 요즘 배우는 것: **Git과 GitHub**

## 이번 주 할 일
- [x] GitHub 가입하기
- [ ] 첫 저장소 꾸미기

## 링크
- [내 GitHub](https://github.com/내아이디)
```

6. **Preview** 탭으로 모양을 확인해요.
7. **Commit changes...** 를 누르고 메시지에 `프로필 README 작성` 을 써서 **Commit changes** 를 눌러요.
8. `https://github.com/내아이디` 에 README가 보이는지 확인해요.

### B. 템플릿으로 연습용 저장소 만들기
1. 강사가 알려 준 `https://github.com/<강사아이디>/git-lesson-start` 에서 **Use this template** → **Create a new repository** 를 골라요.

   ![강사 템플릿 저장소의 Use this template 버튼](img/01-use-template.svg)
2. **Owner** 는 내 아이디, **Repository name** 은 `github-lesson`, **Public** 으로 **Create repository** 를 눌러요. Pages와 보호 규칙은 공개 저장소에서만 돼서 Private 이면 안 돼요.
3. `README.md` 를 열고 연필 아이콘을 눌러요.
4. `○○○`, 한 줄 소개, 좋아하는 것 두 가지, 링크의 `내아이디` 를 내 것으로 바꿔요. 문법표에서 한 가지 이상(굵게, 체크박스, 표 등)을 더 넣어요.
5. **Preview** 로 읽어 봐요. 누구나 볼 수 있는 글이에요. 전화번호, 집 주소, 생년월일, 회사 정보가 있으면 지워요. 실명 대신 별명을 써도 돼요.
6. **Commit changes...** → 메시지 `README에 자기소개 작성` → **Commit changes** 를 눌러요.
7. 저장소 첫 화면의 커밋 메시지를 눌러 봐요. 추가한 줄은 초록색, 지운 줄은 빨간색이에요.

### C. 프로필 더 꾸미기 (선택, 시간이 남으면)
1. **대표 저장소 고정**: 프로필의 **Customize your pins** 에서 `github-lesson`을 골라요(최대 6개).
2. **웹 편집기**: 저장소 화면에서 `.` 키를 누르면 `github.dev`에서 브라우저 안 VS Code가 열려요. **Source Control** 에서 **Commit & Push** 해요.
3. **Profilinator**: https://profilinator.rishav.dev/ 에서 섹션을 골라 **Generate README.md** 로 만든 Markdown을 프로필 README에 붙여 넣고 커밋해요. 쓰인 기호를 읽어 보고 소개 문장은 내 말로 고쳐요.

## 다 됐는지 확인
채팅에 올려 주세요.
1. 프로필 주소 `https://github.com/내아이디` (README가 보이는 스크린샷도)
2. 저장소 주소 `https://github.com/내아이디/github-lesson`
3. 2번 저장소의 README 화면 스크린샷

## 막혔을 때
- **프로필에 README가 안 보여요.**
  저장소 이름이 아이디와 한 글자라도 다르면 안 보여요. **Public** 인지, README.md가 비어 있지 않은지도 봐요.
- **이미지가 깨져요.**
  `![설명](주소)` 의 기호와 아이디 오타를 확인해요.
- **표가 그냥 글자로 나와요.**
  `|---|---|` 줄이 빠졌거나 표 앞뒤에 빈 줄이 없어요.
- **목록이나 제목이 붙어 나와요.**
  `#`, `-` 뒤에 공백이 한 칸 있어야 해요. `# 제목` 처럼 써요.
- **Use this template 버튼이 안 보여요.**
  로그인했는지, 내 저장소가 아닌 강사의 원본 저장소 화면인지 봐요.
- **저장소 이름이 이미 있대요.**
  이미 만든 `github-lesson` 을 그대로 써요.
