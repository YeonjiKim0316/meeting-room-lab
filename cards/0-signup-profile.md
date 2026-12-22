# 카드 0. GitHub 가입과 환경 점검
> 사전 과제(수업 전에 미리) · 예상 시간 30분

## 목표
- GitHub 계정을 만들고 2단계 인증을 켜요.
- Git과 VS Code 설치를 확인하고, Git에 내 이름과 이메일을 알려 줘요.

## 시작 전 상태
- 노트북, 인터넷, 받을 수 있는 이메일 주소, 곁에 둔 휴대폰이 있어요.

## 한눈에 보기
```mermaid
flowchart TD
  A["GitHub 가입"] --> B["프로필 꾸미기"] --> C["2단계 인증"] --> D["noreply 이메일 복사"]
  D --> E["Git·VS Code<br/>설치 확인"] --> F["git config<br/>이름·이메일"]
```

## 따라 하기

### 1. GitHub 가입
1. https://github.com 에서 오른쪽 위 **Sign up** 을 눌러요.
2. 이메일, 비밀번호, 아이디(username)를 입력해요.

   ![GitHub 가입 화면: 이메일, 비밀번호, 아이디 칸](img/00-signup.svg)
3. 퍼즐 확인 후, 이메일로 온 인증 코드를 입력해요.

아이디는 영어 소문자, 숫자, 하이픈(`-`)만 써요. 예: `gildong-hong`
- 주소(`https://github.com/아이디`)에 그대로 들어가니 오래 써도 괜찮은 말로 정해요.

### 2. 프로필 사진과 소개
1. 오른쪽 위 내 사진 → **Settings** → 왼쪽 **Public profile** 로 가요.
2. **Name**, **Bio**(한 줄 소개), **Profile picture** → **Edit** → **Upload a photo** 를 채워요.
3. 맨 아래 **Update profile** 을 눌러요.

### 3. 2단계 인증(2FA) 켜기
1. **Settings → Password and authentication → Two-factor authentication** 에서 **Enable two-factor authentication** 을 눌러요.

   ![설정의 Password and authentication에서 2단계 인증 켜기](img/00-2fa.svg)
2. 인증 앱(Authenticator)이나 passkey 중 편한 방법으로 안내를 따라가요.
3. **복구 코드(Recovery codes)** 는 꼭 저장해 둬요. 휴대폰을 잃어버렸을 때 써요.

> 학생 인증(GitHub Education)은 선택이에요. 수업 실습은 없어도 다 할 수 있어요.

### 4. 커밋에 쓸 이메일 정하기
공개 저장소에서는 커밋의 이메일이 보여요. 가림용 주소를 써요.

1. **Settings → Emails** 에서 **Keep my email addresses private** 를 체크해요.
2. 같은 화면의 `숫자+아이디@users.noreply.github.com` 주소를 복사해 둬요.

   ![설정의 Emails에서 이메일 비공개와 noreply 주소](img/00-emails.svg)

### 5. Git과 VS Code 설치 확인
Windows는 **PowerShell**, macOS는 **터미널**을 열어요.

```bash
git --version
code --version
```

버전이 나오면 돼요. "인식할 수 없습니다"나 `command not found`가 나오면 설치해요.
- Git: https://git-scm.com/download/win (설치 화면은 모두 **Next**)
- VS Code: https://code.visualstudio.com (**PATH에 추가** 항목이 있으면 체크)
- 설치 후 터미널을 **완전히 닫았다가 다시 열고** 다시 확인해요.
- macOS는 `git --version` 을 처음 치면 개발자 도구 설치 창이 떠요. **설치**를 눌러요.

### 6. Git에 내 정보 알려 주기
따옴표 안은 내 것으로 바꿔서 한 줄씩 입력해요.

```bash
git config --global user.name "내 이름 또는 아이디"
git config --global user.email "숫자+아이디@users.noreply.github.com"
git config --global init.defaultBranch main
git config --global pull.rebase false
git config --global core.editor "code --wait"
```

- `user.name`, `user.email`: 커밋에 찍히는 정보
- `init.defaultBranch main`: 새 저장소의 기본 브랜치 이름
- `pull.rebase false`: `git pull` 때 헷갈리는 안내가 안 뜨게 해요.
- `core.editor`: Git 편집기를 VS Code로 열어요. `code --version` 이 나올 때만 입력해요.

`user.name=`, `user.email=` 줄이 보이면 돼요.

```bash
git config --global --list
```

## 다 됐는지 확인
채팅에 올려 주세요.
1. 내 프로필 주소 (`https://github.com/내아이디`)
2. `git --version`, `code --version`, `git config --global --list` 결과가 같이 보이는 스크린샷
3. 2단계 인증을 켰는지 예/아니요

## 막혔을 때
- **아이디가 이미 사용 중이래요.**
  뒤에 숫자나 단어를 붙여요. 예: `gildong-hong-dev`
- **`git`(또는 `code`)을 인식할 수 없대요.**
  터미널을 완전히 닫고 다시 열어요. 안 되면 설치 프로그램에서 PATH 추가를 확인해요. macOS의 `code` 는 VS Code에서 `Cmd+Shift+P` → `Shell Command: Install 'code' command in PATH` 를 실행해요.
- **인증 앱 코드가 계속 틀렸대요.**
  휴대폰 시간을 자동 설정으로 하고 새 코드를 넣어요. 안 되면 복구 코드를 써요.
- **한글 이름을 넣어도 되나요?**
  돼요. 계정에 연결하는 건 이메일이에요.
- **커밋했는데 잔디(초록 칸)가 안 생겨요.**
  `user.email`이 **Settings → Emails** 주소와 같은지, main에 들어간 커밋인지, Fork가 아닌 내 저장소인지 봐요. 반영에 시간이 걸릴 수 있어요.
- **회사·학교 PC라서 설치가 막혀요.**
  수업 전에 채팅으로 알려 주세요.

화면 메뉴 이름이나 위치는 조금 다를 수 있어요.
