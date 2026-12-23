# 한 장 요약표
> 부록 · 수업 내내 옆에 띄워 두고 보는 카드

## 매일 하는 한 바퀴
```mermaid
flowchart LR
  I["이슈"] --> S["Sync Changes"] --> B["브랜치"] --> E["고치기<br/>Copilot과 함께"] --> C["확인하고 커밋"] --> P["Publish Branch"] --> R["PR · 리뷰 · 머지"]
```

## VS Code 버튼
| 하고 싶은 것 | 버튼 | 같은 명령 |
|---|---|---|
| 저장소 받기 | `Ctrl+Shift+P` → `Git: Clone` | `git clone 주소` |
| 바뀐 곳 보기 | **Source Control**(`Ctrl+Shift+G`)에서 파일 누르기 | `git diff` |
| 담기 | 파일 옆 **+** | `git add 파일` |
| 커밋 | 메시지 쓰고 **Commit** | `git commit -m "메시지"` |
| 커밋 전으로 되돌리기 | 파일 옆 **↶** | `git restore 파일` |
| 담은 것 빼기 | 파일 옆 **−** | `git restore --staged 파일` |
| 하던 일 치우기 | **⋯ → Stash → Stash** | `git stash` |
| 치운 일 꺼내기 | **⋯ → Stash → Pop Latest Stash** | `git stash pop` |
| 받고 올리기 | **Sync Changes** | `git pull` 후 `git push` |
| 브랜치 만들기 | 왼쪽 아래 브랜치 이름 → **Create new branch...** | `git switch -c 이름` |
| 브랜치 바꾸기 | 왼쪽 아래 브랜치 이름 | `git switch 이름` |
| 새 브랜치 올리기 | **Publish Branch** | `git push -u origin 이름` |
| 폴더를 저장소로 | **Initialize Repository** | `git init` |

macOS는 `Ctrl` 대신 `Cmd`예요. **Source Control**은 `Ctrl+Shift+G` 그대로예요.

## GitHub 화면 어디에 있나요
| 하고 싶은 것 | 위치 |
|---|---|
| 할 일 만들기 | **Issues → New issue** |
| PR 열기 | **Compare & pull request** 또는 **Pull requests → New pull request** |
| 이슈 저절로 닫기 | PR 본문에 `Closes #번호` |
| PR 승인 | **Files changed → Review changes → Approve** |
| 고쳐 달라고 하기 | **Files changed → Review changes → Request changes** |
| 머지한 PR 되돌리기 | 머지된 PR 아래쪽 **Revert** |
| 짝 초대 | **Settings → Collaborators → Add people** |
| 웹페이지 공개 | **Settings → Pages** |
| 자동 검사 결과 | **Actions** |
| 조직 만들기 | 내 사진 → **Organizations → New organization** |
| 보드 만들기 | 조직 → **Projects → New project → Board** |
| 기본 브랜치 바꾸기 | **Settings → General → Default branch** |
| 브랜치 보호 규칙 | **Settings → Rules → Rulesets** |
| 버전 내기 | **Releases → Draft a new release** |

## 충돌이 나면
1. **Source Control ⋯ → Pull, Push → Fetch**
2. **⋯ → Branch → Merge...** → `origin/main`(3일차부터는 `origin/develop`)
3. **Accept Current**(내 것) / **Accept Incoming**(받아 온 것) / **Accept Both**(둘 다)
4. **+** → **Commit** → **Sync Changes**

## Git flow (3일차부터)
| 브랜치 | 어디서 만들어요 | PR의 base |
|---|---|---|
| `feature/…` | `develop` | `develop` |
| 릴리스 | `develop` 그대로 | `main` |
| `hotfix/…` | `main` | `main`, 그다음 `main`에서 `develop`으로 |

## AI와 일하는 순서 (4일차)
이슈의 예시표 → AI가 테스트와 코드 → 화면에서 확인 → 바뀐 줄 읽기 → 사람이 커밋 → `test`·`lint` → AI 리뷰에 답하기 → 사람이 승인

- Chat 열기: `Ctrl+Alt+I`(macOS `Ctrl+Cmd+I`). **Ask**는 답만, **Agent**는 파일을 고쳐요.
- 메시지 칸 반짝이는 커밋 메시지를 써 줘요.

## 터미널에서 쓰는 명령
| 하고 싶은 것 | 명령 |
|---|---|
| 지금 폴더 / 안에 있는 것 | `pwd` / `ls` |
| 폴더로 들어가기 / 나가기 | `cd 폴더이름` / `cd ..` |
| 지금 상태 | `git status` |
| 커밋 기록 | `git log --oneline` |
| GitHub 소식만 가져오기 | `git fetch` |
| 빈 GitHub 저장소와 연결 | `git remote add origin 주소` 후 `git push -u origin main` |
| 이미 올린 커밋 취소 | `git revert 커밋번호` |
| 테스트 돌리기 | `npm test` |

## 이런 명령도 있어요
수업에서는 하지 않아요. 필요할 때 찾아 써요.

| 이럴 때 | 명령 |
|---|---|
| 방금 커밋의 메시지를 고치고 싶어요 | `git commit --amend -m "새 메시지"` |
| 다른 브랜치의 커밋 하나만 필요해요 | `git cherry-pick 커밋번호` |
| 자잘한 커밋 3개를 정리하고 싶어요 | `git rebase -i HEAD~3` |
| 사라진 커밋을 찾고 싶어요 | `git reflog` |

`--amend`와 `rebase`는 기록을 바꿔요. 아직 올리지 않은 커밋에만 써요.

## 꼭 지킬 것
- 비밀번호, API 키, `.env`는 커밋하지 않아요.
- 회사 코드, 고객 정보, 비밀번호는 AI에게 넣지 않아요.
- 올린 커밋은 지우지 말고 되돌려요(revert).
- 한 커밋, 한 PR에는 한 가지 일만 담아요.
- 설명할 수 없는 코드는 커밋하지 않아요.
