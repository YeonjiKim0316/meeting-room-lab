# 카드 3-1. Organization 만들고 조 저장소 준비하기
> 3일차 1교시 · 예상 시간 30분 · 조 활동(2~4명)

## 목표
- 조 이름의 Organization(조직)을 만들고, 역할과 권한을 직접 확인해요.
- 조원 모두 조 포트폴리오 저장소를 받아 테스트를 돌려요.

## 시작 전 상태
- `node -v`를 치면 버전이 나와요(카드 2-8).
- 조장 1명을 정했어요. 조장은 화면을 공유해요.

## 한눈에 보기
Organization은 여러 사람이 저장소를 함께 갖는 **팀 계정**이에요.
```mermaid
flowchart TB
  subgraph O["우리 조 Organization"]
    R2["team-portfolio<br/>조 포트폴리오"]
  end
  L["조장: Owner<br/>설정과 초대"] --> O
  M["조원: Member<br/>저장소에서 작업"] --> O
```

## 따라 하기

### 1. 조장: 조직 만들기
1. 내 사진 → **Organizations**(또는 **Your organizations**) → **New organization** → **Create a free organization**을 눌러요.

   ![새 Organization 만들기: Free 플랜과 이름 칸](img/14-new-org.svg)
2. 이름은 영어 조 이름(예: `git-class-team3`)이에요. 이미 있으면 숫자를 붙여요.
3. 초대 화면에서 조원 아이디를 모두 넣어요.
4. 조직 **Settings → Member privileges → Base permissions**를 **Write**로 바꿔요. 조원이 조직의 저장소에 push할 수 있게 돼요.

### 2. 조원: 들어가서 역할 확인하기
1. 메일이나 GitHub 알림에서 **Join**을 눌러요.
2. 조직의 **People** 탭에서 내 이름을 찾아요. 나는 **Member**, 조장은 **Owner**예요.
3. 조직에 **Settings** 탭이 보이는지 조장 화면과 비교해요. 조직 설정은 Owner만 바꿀 수 있어요.

### 3. 조장: 조 저장소 만들기
1. 강사가 준 템플릿 주소에서 **Use this template → Create a new repository**를 눌러요.
2. **Owner**는 조직, 이름은 `team-portfolio`, **Public**으로 만들어요.
3. 저장소 **Actions** 탭에서 **CI**가 초록인지 봐요. 실행이 없으면 왼쪽 **CI → Run workflow → Run workflow**를 눌러요.

### 4. 모두: 받아서 열어 보기
1. VS Code에서 `Git: Clone`으로 `조직이름/team-portfolio`를 `git-class` 폴더에 받아 열어요.
2. **Terminal → New Terminal**에서 테스트를 돌려요. 테스트는 코드가 맞게 움직이는지 대신 확인해 주는 검사예요.
   ```bash
   npm test
   ```
   `pass 6`, `skipped 4`가 나오면 성공이에요.
3. `index.html`을 더블클릭하면 아직 조원이 없는 페이지가 열려요. 오늘 채울 거예요.

## 다 됐는지 확인
- 조장은 조직 주소를, 조원은 **People** 탭의 내 역할과 `npm test` 결과를 채팅에 올려요.

## 일찍 끝났다면 (선택)

### 조직 첫 화면 꾸미기
한 명이 해요. 개인 프로필 README처럼 조직에도 소개를 붙일 수 있어요.
1. 조직 **Repositories → New repository**에서 이름을 `.github`, **Public**으로 만들고 **Add a README file**을 켜요.
2. **Add file → Create new file**에서 파일 이름에 `profile/README.md`를 써요. `/`를 치면 폴더가 생겨요.
3. 아래를 붙여 넣고 바꾼 뒤 커밋해요.
   ```markdown
   # 우리 조를 소개해요

   > 우리 조의 한마디

   - 조원: @아이디, @아이디
   - 만드는 것: 조 포트폴리오
   ```
4. 조직 첫 화면에 소개가 나오는지 봐요.

**People** 탭에서 내 이름 옆 **Private**을 **Public**으로 바꾸면 내 프로필에도 조직이 보여요.

### 명령으로 브랜치부터 머지까지 복습하기
터미널에서 먼저 기억나는 대로 쳐 봐요. 막히면 명령을 펼쳐요.
1. `git-class` 폴더 안에 `warm-up` 폴더를 만들고 Git을 시작해요.
2. `menu.md`에 `점심: 김밥`을 써서 커밋해요.
3. `feature/drink` 브랜치를 만들고, `음료: 커피` 한 줄을 더해 커밋해요.
4. `main`으로 돌아와 머지하고 기록을 봐요. 커밋 두 개가 보이면 성공이에요.

<details>
<summary>명령 보기</summary>

```bash
cd ~/Desktop/git-class
mkdir warm-up
cd warm-up
git init
echo "점심: 김밥" > menu.md
git add menu.md
git commit -m "점심 메뉴 추가"
git switch -c feature/drink
echo "음료: 커피" >> menu.md
git commit -am "음료 추가"
git switch main
git merge feature/drink
git log --oneline
```

</details>

## 막혔을 때
- **`.github` 저장소를 만들 수 없어요**: 조장이 조직 **Settings → Member privileges → Repository creation**에서 **Public**을 켜거나 대신 만들어요.
- **조직 첫 화면에 소개가 안 나와요**: 저장소가 **Public**인지, 파일이 `profile` 폴더 안의 `README.md`인지 봐요.
- **초대가 안 보여요**: https://github.com/notifications 를 보거나, 조직 주소를 직접 열면 위쪽에 초대가 떠요.
- **조직의 저장소가 VS Code 목록에 없어요**: 저장소의 초록 **Code** 버튼에서 HTTPS 주소를 복사해 `Git: Clone`에 붙여 넣어요.
- **`node`나 `npm`을 찾을 수 없대요**: Node.js LTS를 설치하고 VS Code를 완전히 닫았다가 열어요.
- **터미널에서 `npm`이 막혀요**: 터미널의 **+** 옆 화살표에서 **Git Bash**를 골라요. 안 되면 `node --test`를 써요.
