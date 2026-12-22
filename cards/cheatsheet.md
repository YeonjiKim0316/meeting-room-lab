# 한 장 요약표
> 부록 · 수업 내내 옆에 띄워 두고 보는 카드

## 처음 한 번만
| 하고 싶은 것 | 명령 |
|---|---|
| 이름 알려 주기 | `git config --global user.name "이름"` |
| 이메일 알려 주기 | `git config --global user.email "숫자+아이디@users.noreply.github.com"` |
| 설정 확인 | `git config --global --list` |

## 매일 쓰는 흐름
```bash
git switch main
git pull
git switch -c 브랜치이름
# ... 파일 고치기 ...
git status
git add 파일
git commit -m "무엇을 했는지"
git push -u origin 브랜치이름  # 올린 뒤 PR을 열어요
```

```mermaid
flowchart TD
  M["main 최신으로<br/>switch · pull"] --> B["브랜치 만들기<br/>switch -c"] --> E["고치기"] --> A["add · commit"] --> P["push"] --> R["PR · 리뷰 · 머지"]
  R -. "다음 작업" .-> M
```

## 상태 보기
| 하고 싶은 것 | 명령 |
|---|---|
| 지금 상태 | `git status` |
| 바뀐 내용(담기 전) | `git diff` |
| 커밋 기록 한 줄씩 | `git log --oneline` |
| 갈라진 모양까지 | `git log --oneline --graph --all` |
| 브랜치 목록 | `git branch` |
| 연결된 원격 주소 | `git remote -v` |

## 저장소 만들고 연결하기
| 하고 싶은 것 | 명령 |
|---|---|
| 지금 폴더를 저장소로 | `git init` |
| GitHub 저장소 가져오기 | `git clone 주소` |
| 빈 GitHub 저장소와 연결 | `git remote add origin 주소` 후 `git push -u origin main` |
| GitHub 소식만 가져오기 | `git fetch` |
| 가져와서 합치기 | `git pull` |

## 브랜치
| 하고 싶은 것 | 명령 |
|---|---|
| 만들고 옮겨 가기 | `git switch -c 이름` |
| 옮겨 가기 | `git switch 이름` |
| 지금 브랜치에 합치기 | `git merge 이름` |
| 지우기(합친 뒤) | `git branch -d 이름` |
| 태그 붙이고 올리기 | `git tag v1.0` 후 `git push origin v1.0` |

## 되돌리기
| 상황 | 명령 |
|---|---|
| 고치던 파일 되돌리기(add 전) | `git restore 파일` |
| 담은 파일 빼기 | `git restore --staged 파일` |
| 방금 커밋 메시지 고치기(push 전) | `git commit --amend -m "새 메시지"` |
| 이미 올린 커밋 취소 | `git revert 커밋번호` |
| 충돌 난 병합 그만두기 | `git merge --abort` |

## 충돌이 나면
`<<<<<<<`, `=======`, `>>>>>>>` 줄을 지우고 남길 내용만 둔 뒤 `git add 파일` → `git commit -m "충돌 해결"` → `git push`

## GitHub 화면 어디에 있나요
| 하고 싶은 것 | 위치 |
|---|---|
| 짝 초대 | **Settings → Collaborators → Add people** |
| 웹페이지 공개 | **Settings → Pages** |
| 할 일 만들기 | **Issues → New issue** |
| PR 열기 | **Compare & pull request** 또는 **Pull requests → New pull request** |
| PR 승인 | **Files changed → Review changes → Approve** |
| 남의 저장소에 기여 | **Fork** → 내 Fork에서 작업 → 원본으로 PR |
| 브랜치 보호 규칙 | **Settings → Rules → Rulesets** |
| 조직 만들기 | 내 사진 → **Organizations → New organization** |
| 조직에서 내 역할 보기 | 조직 → **People** |
| 조직 첫 화면 꾸미기 | 조직의 `.github` 저장소 → `profile/README.md` |
| 보드 만들기 | 조직 → **Projects → New project → Board** |
| 자동 검사 결과 | 저장소 → **Actions** |
| 기본 브랜치 바꾸기 | **Settings → General → Default branch** |
| 웹 편집기 | 저장소 화면에서 `.` 키 |

## Git flow (3일차부터)
| 브랜치 | 어디서 나와요 | PR의 base |
|---|---|---|
| `feature/…` | `develop` | `develop` |
| `release/…` | `develop` | `main`, `develop` 두 번 |
| `hotfix/…` | `main` | `main`, `develop` 두 번 |

```bash
git switch develop
git pull
git switch -c feature/번호-설명
npm test
git push -u origin feature/번호-설명
```

## AI와 일하는 순서 (4일차)
이슈의 예시표 → AI가 테스트 → 빨간색 확인 → AI가 구현 → 바뀐 줄 읽기 → 사람이 커밋 → `test`·`lint` → AI 리뷰 판정 → 사람이 승인

## VS Code Copilot (2일차부터, 손으로 한 번 한 뒤에)
- 채팅: `Ctrl+Alt+I`(macOS `Ctrl+Cmd+I`), 모드는 **Ask**. 4일차에는 파일을 고치는 **Agent**도 써요.
- 실패한 명령 옆 반짝이 → **Explain using Copilot**
- 메시지 칸 반짝이 → **Generate Commit Message**
- 코드 선택 → 오른쪽 클릭 → Copilot **Review**
- 준 명령은 이해한 뒤에 쳐요. 비밀번호, 회사 코드, 고객 정보는 넣지 않아요.

## CodeRabbit 명령 (PR 댓글)
`@coderabbitai review`(리뷰 요청), `@coderabbitai full review`(처음부터 다시), `@coderabbitai help`

## 꼭 지킬 것
- 커밋 전에 `git status`를 봐요.
- 비밀번호, API 키, `.env`는 커밋하지 않아요.
- push한 커밋은 revert로 되돌려요.
- 한 커밋, 한 PR에는 한 가지 일만 담아요.
