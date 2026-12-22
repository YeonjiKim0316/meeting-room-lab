# 카드 3-5. 첫 GitHub Actions
> 3일차 5교시 · 예상 시간 25분

## 목표
- 이벤트, 잡, 스텝, 러너가 무엇인지 말해요.
- 워크플로를 직접 써서 초록 체크와 빨간 X를 모두 봐요.

## 시작 전 상태
- `git switch develop` → `git pull`로 최신이에요.

## 워크플로 구조
```mermaid
flowchart LR
  E["이벤트<br/>push"] --> W
  subgraph W["워크플로 (yml 파일)"]
    subgraph J["잡: 러너(GitHub 컴퓨터) 한 대"]
      S1["스텝 1<br/>코드 받기"] --> S2["스텝 2<br/>명령 실행"]
    end
  end
  W --> R["초록 체크 / 빨간 X"]
```

## 따라 하기

### 1. 내 브랜치 만들기
오늘은 연습이라 이 브랜치는 합치지 않아요.
```bash
git switch -c practice/actions-내아이디
mkdir -p .github/workflows
```

### 2. 워크플로 쓰기
`.github/workflows/hello-내아이디.yml`을 만들고 붙여 넣어요. 들여쓰기는 빈칸 2개예요.
```yaml
name: 안녕 내아이디
on:
  push:
    branches: ["practice/**"]
permissions:
  contents: read
jobs:
  hello:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - name: 인사하기
        run: echo "안녕, Actions"
      - name: 파일이 있는지 보기
        run: test -f index.html
```

### 3. 올려서 실행 보기
```bash
git add .github
git commit -m "첫 워크플로 추가"
git push -u origin practice/actions-내아이디
```
저장소 **Actions** 탭에서 내 실행을 눌러 **hello → 인사하기**의 로그를 읽어요.

### 4. 일부러 실패시키기
1. 마지막 줄을 없는 파일로 바꿔요: `run: test -f nothing.html`
2. 커밋하고 push해요.
3. 빨간 X를 눌러 어느 스텝에서 멈췄는지 찾아요. `exit code 1`이 실패라는 뜻이에요.

### 5. 고치고 정리하기
1. `index.html`로 되돌려 push하고 초록 체크를 봐요.
2. 브랜치를 지워요.
   ```bash
   git switch develop
   git push origin --delete practice/actions-내아이디
   git branch -D practice/actions-내아이디
   ```

## Copilot으로 해 보기 (손으로 한 번 끝낸 뒤에)
- 실패한 로그를 Chat에 붙이고 "왜 실패했는지 초보자에게 설명해 줘"라고 물어요. 내가 찾은 이유와 같은지 봐요.

## 다 됐는지 확인
- 빨간 X와 초록 체크가 하나씩 보이는 **Actions** 화면을 채팅에 올려요.

## 막혔을 때
- **실행이 하나도 안 생겨요**: 조장이 **Actions → 준비 확인 → Run workflow**를 눌러 초록을 본 뒤, 파일을 조금 고쳐 다시 push해요.
- **내 실행만 안 생겨요**: 폴더가 `.github/workflows`인지, 브랜치 이름이 `practice/`로 시작하는지 봐요.
- **`Invalid workflow file`**: 들여쓰기 문제예요. 위 예시와 줄 시작 위치를 비교해요.
- **오래 노란색이에요**: 러너를 기다리는 중이에요. 조금 기다려요.
