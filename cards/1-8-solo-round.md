# 카드 1-8. 혼자서 한 바퀴
> 1일차 8교시 · 예상 시간 25분

## 목표
- 오늘 배운 것을 카드를 보지 않고 처음부터 끝까지 해요.

## 시작 전 상태
- 카드 1-7까지 끝났어요. 막힐 때만 요약표를 봐요.

## 한눈에 보기
```mermaid
flowchart LR
  A["폴더 만들기"] --> B["git init"] --> C["커밋 3개"] --> D["GitHub에 push"] --> E["revert 1번"] --> F["다시 push"]
```

## 따라 하기

### 1. 저장소 만들기
`git-class` 폴더 안에 `my-favorites` 폴더를 만들고 Git 저장소로 만들어요.

### 2. 커밋 3개 쌓기
1. `movies.md`에 좋아하는 영화 하나를 쓰고 커밋해요.
2. `foods.md`에 좋아하는 음식 하나를 쓰고 커밋해요.
3. `movies.md`에 한 줄을 더하고 커밋해요.

메시지만 읽어도 무엇을 했는지 알 수 있게 써요.

### 3. GitHub에 올리기
GitHub에 README 없이 빈 저장소 `my-favorites`를 만들고 연결해 push해요.

### 4. 되돌리기
마지막 커밋을 기록을 지우지 않고 취소한 뒤 다시 push해요.

### 5. 짝과 확인하기
저장소 주소를 바꿔 보고, 커밋 4개의 메시지만으로 무슨 일을 했는지 맞혀 봐요.

## 퀴즈
<details><summary>1. <code>git add</code>한 파일은 어디에 있나요?</summary>

스테이징이에요. 아직 커밋된 것은 아니에요.

</details>

<details><summary>2. push한 커밋을 취소할 때 reset 대신 revert를 쓰는 이유는요?</summary>

이미 받아 간 사람과 기록이 어긋나지 않아요.

</details>

<details><summary>3. <code>.env</code>를 커밋하지 않으려면요?</summary>

커밋하기 전에 <code>.gitignore</code>에 적어요.

</details>

## 다 됐는지 확인
- `git log --oneline` 결과 4줄과 저장소 주소를 채팅에 올려요.

## 막혔을 때
<details><summary>명령 전체 보기</summary>

```bash
cd ~/Desktop/git-class
mkdir my-favorites
cd my-favorites
git init
echo "- 인사이드 아웃" > movies.md
git add movies.md
git commit -m "좋아하는 영화 추가"
echo "- 떡볶이" > foods.md
git add foods.md
git commit -m "좋아하는 음식 추가"
echo "- 토이 스토리" >> movies.md
git commit -am "영화 하나 더 추가"
git remote add origin https://github.com/내아이디/my-favorites.git
git push -u origin main
git revert HEAD --no-edit
git push
```

</details>
