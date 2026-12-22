# 카드 3-5. 내 포트폴리오에 GitHub Actions 붙이기
> 3일차 5교시 · 예상 시간 30분

## 목표
- 이벤트, 잡, 스텝, 러너가 무엇인지 말해요.
- 테스트를 통과해야만 내 포트폴리오가 공개되게 해요.

## 시작 전 상태
- 2일차에 만든 내 포트폴리오 `github-lesson`이 공개돼 있어요.
- 이번 카드는 조 저장소가 아니라 **내 저장소**에서 해요.
- 포트폴리오를 못 끝냈으면 맨 아래 **1차를 못 끝냈을 때**부터 해요.

## 워크플로 구조
**이벤트**가 생기면 **러너**(GitHub이 빌려주는 컴퓨터)가 **잡**을 하나씩 하고, 잡은 여러 **스텝**으로 되어 있어요.
```mermaid
flowchart LR
  E["이벤트<br/>push"] --> T["잡 1: test<br/>내용 검사"]
  T -- "초록" --> D["잡 2: deploy<br/>사이트 공개"]
  T -- "빨강" --> X["멈춤<br/>공개 안 됨"]
```

## 따라 하기

### 1. 내 컴퓨터에서 먼저 검사하기
```bash
cd ~/Desktop/git-class/github-lesson
git switch main
git pull
npm test
```
`pass 4`가 나와야 해요. 실패하면 이름을 읽고 `app.js`를 고쳐요. 검사하는 것은 네 가지예요.

| 검사 | 실패하는 경우 |
|---|---|
| 이름을 바꿨다 | `○○○`이 남아 있어요 |
| 좋아하는 것이 두 개 이상이다 | 하나만 썼어요 |
| GitHub 주소가 맞다 | `https://github.com/`이 빠졌어요 |
| 전화번호가 없다 | `010-0000-0000` 같은 번호가 있어요 |

### 2. 공개 방식 바꾸기
내 저장소 **Settings → Pages → Source**를 **GitHub Actions**로 바꿔요.

### 3. 워크플로 쓰기
```bash
mkdir -p .github/workflows
```
`.github/workflows/site.yml`을 만들고 붙여 넣어요. 들여쓰기는 빈칸 2개예요.
```yaml
name: 테스트하고 공개하기
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: lts/*
      - name: 내용 검사하기
        run: npm test
  deploy:
    needs: test
    runs-on: ubuntu-latest
    environment:
      name: github-pages
    steps:
      - uses: actions/checkout@v7
      - name: 공개할 파일만 모으기
        run: mkdir _site && cp index.html app.css app.js _site/
      - uses: actions/configure-pages@v6
      - uses: actions/upload-pages-artifact@v5
        with:
          path: _site
      - uses: actions/deploy-pages@v5
```
`needs: test`가 "test가 초록일 때만 deploy를 해요"라는 뜻이에요.

### 4. 올려서 실행 보기
```bash
git add .github
git commit -m "테스트하고 공개하는 워크플로 추가"
git push
```
저장소 **Actions** 탭에서 `test`와 `deploy`가 차례로 초록이 되는지 봐요. **test → 내용 검사하기**의 로그도 읽어요.

### 5. 일부러 실패시키기
1. `app.js`의 `github`에서 `https://`를 지우고 커밋, push해요.
   ```bash
   git commit -am "일부러 깨뜨리기"
   git push
   ```
2. `test`는 빨간 X, `deploy`는 건너뜀이에요. 어느 검사에서 멈췄는지 로그에서 찾아요.
3. 공개된 사이트를 열어 봐요. 링크가 깨지지 않은 **예전 내용 그대로**예요.

### 6. 고쳐서 다시 공개하기
`https://`를 되살리고, 한 줄 소개도 바꿔 올려요.
```bash
npm test
git commit -am "주소 고치고 소개 바꾸기"
git push
```
초록이 되면 사이트에서 바뀐 소개를 확인해요.

## Copilot으로 해 보기 (손으로 한 번 끝낸 뒤에)
- 실패한 로그를 Chat에 붙이고 "왜 실패했는지 초보자에게 설명해 줘"라고 물어요. 내가 찾은 이유와 같은지 봐요.

## 다 됐는지 확인
- 빨간 X와 초록 체크가 하나씩 보이는 **Actions** 화면과 내 사이트 주소를 채팅에 올려요.

## 막혔을 때
- **실행이 하나도 안 생겨요**: 폴더가 `.github/workflows`인지, `main`에 push했는지 봐요.
- **`Invalid workflow file`**: 들여쓰기 문제예요. 위 예시와 줄 시작 위치를 비교해요.
- **`deploy`만 실패해요**: 2번의 Source를 바꾸고 실패한 실행에서 **Re-run jobs**를 눌러요.
- **`npm test`에서 `Could not read package.json`이 나와요**: 다른 폴더에 있어요. `cd ~/Desktop/git-class/github-lesson`을 먼저 쳐요.
- **오래 노란색이에요**: 러너를 기다리는 중이에요. 조금 기다려요.

## 1차를 못 끝냈을 때
`github-lesson` 저장소가 없으면 카드 1-2의 B로 만들고 clone해요. 그다음 2일차까지의 완성본을 가져와요.
```bash
cd ~/Desktop/git-class/github-lesson
git switch main
git pull
git fetch https://github.com/<강사아이디>/git-lesson-start.git done/2-8
git checkout FETCH_HEAD -- .
```
`app.js`의 가상 소개를 내 내용으로, `octocat`을 내 아이디로 바꾸고 올려요.
```bash
git add .
git commit -m "2일차 상태로 맞추기"
git push
```
Pages는 위의 2번에서 바로 **GitHub Actions**로 골라요.
