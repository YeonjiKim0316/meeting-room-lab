# 카드 2-4. 충돌 해결
> 2일차 4교시 · 예상 시간 25분 · 짝 활동

## 목표
- 짝과 같은 줄을 고쳐서 일부러 충돌을 만들어요.
- 충돌 표시를 읽고 VS Code로 해결해요.
- 해결한 지점에 태그를 붙여요.

## 시작 전 상태
- 짝(A, B)이 정해졌고 A의 `github-lesson`을 함께 써요.

## 충돌이 생기는 순서
```mermaid
sequenceDiagram
  participant A
  participant G as GitHub
  participant B
  Note over A,B: 둘 다 team.md 같은 줄을 고쳐 커밋
  A->>G: push (성공)
  B->>G: push (거절: fetch first)
  B->>G: pull
  Note over B: CONFLICT, 직접 해결
  B->>G: add, commit, push
```

## 따라 하기
1. **A**: **Settings → Collaborators → Add people**로 B를 초대해요.

   ![저장소 설정의 Collaborators에서 Add people](img/09-collaborators.svg)
2. **B**: 초대를 수락(**Accept invitation**)하고 A의 저장소를 clone해요.
   ```bash
   cd ~/Desktop/git-class
   git clone https://github.com/A아이디/github-lesson.git pair-lesson
   cd pair-lesson
   ```
3. **둘 다**: `team.md`의 `조 이름:` 줄을 서로 다르게 고쳐 커밋해요. push는 아직이에요.
   ```bash
   git add team.md
   git commit -m "조 이름 정하기"
   ```
4. **A**가 먼저 push해요.
5. **B**가 push하면 거절돼요. B가 모르는 A의 커밋이 있어서예요.
   ```text
   ! [rejected]        main -> main (fetch first)
   ```
6. **B**: 받아서 합쳐요.
   ```bash
   git pull
   ```
   ```text
   CONFLICT (content): Merge conflict in team.md
   Automatic merge failed; fix conflicts and then commit the result.
   ```
7. **B**: VS Code에서 `team.md`를 열면 이렇게 보여요.
   ```text
   <<<<<<< HEAD
   조 이름: B가 쓴 이름
   =======
   조 이름: A가 쓴 이름
   >>>>>>> 3f2a1c9e8b...(긴 커밋 번호)
   ```
   - `HEAD` 아래는 내 것, `=======` 아래는 받아온 것이에요.
   - **Accept Current Change**, **Accept Incoming Change**, **Accept Both Changes** 중 하나를 누르거나 직접 고쳐요.
   - 짝과 의논해 이름 한 줄만 남기고 표시 줄(`<<<<<<<`, `=======`, `>>>>>>>`)을 모두 지워요.

   ![VS Code 충돌 화면: Accept Current, Incoming, Both 버튼](img/09-conflict-vscode.svg)
8. **B**: 해결을 마무리하고 올려요.
   ```bash
   git add team.md
   git commit -m "조 이름 충돌 해결"
   git push
   ```
9. **A**: `git pull`로 받아서 최종 이름을 확인해요.
10. **A**: 태그를 붙이고 올려요. **Tags**(또는 **Releases** 옆)에서 `v1.0`이 보여요.
    ```bash
    git tag v1.0
    git push origin v1.0
    ```

## 짝이 없을 때(혼자 하기)
브랜치 두 개로 같은 줄을 고치면 `CONFLICT`가 나요. 7~8번처럼 해결해요.
```bash
git switch -c team-a
# team.md의 조 이름을 "가"로 고치고 커밋
git switch main
# team.md의 조 이름을 "나"로 고치고 커밋
git merge team-a
```

## Copilot으로 해 보기 (손으로 한 번 끝낸 뒤에)
- 충돌을 한 번 더 만들고 **Resolve Conflicts with AI**(실험 기능이라 안 보일 수 있어요)를 눌러 봐요.
- 표시 줄이 모두 사라졌고 짝과 정한 내용이 맞는지 **직접 확인한 뒤** 커밋해요. 최종 결정은 사람이 해요.

## 다 됐는지 확인
- **Commits** 화면의 "조 이름 충돌 해결" 커밋과 `v1.0` 태그 화면을 채팅에 올려요.

## 막혔을 때
- **B가 push할 때 `Permission denied` / 403**: 초대를 아직 수락하지 않았어요. 초대 메일의 링크를 눌러요.
- **`divergent branches` 안내가 나와요**: 카드 0의 `pull.rebase false`를 빼먹었어요. 설정하고 다시 `git pull` 해요.
- **표시 줄을 지우지 않고 커밋했어요**: 줄을 지우고 다시 커밋해요.
- **그만두고 싶어요**: `git merge --abort`로 pull 전으로 돌아가요.
- **Accept 버튼이 안 보여요**: 직접 줄을 지워도 돼요. 한국어 VS Code에서는 "현재 변경 사항 수락"이에요.
