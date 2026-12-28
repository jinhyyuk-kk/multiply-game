# 구구단

초등학생이 손가락으로 톡톡 눌러 외우는 구구단(2~9단, 11~19단)과 제곱수(1²~20²) 연습 사이트입니다.
onlyou.uk 서비스 중 하나입니다.
Cloudflare Workers의 정적 파일 기능(Workers Assets)만 사용하며, Worker 스크립트와 데이터베이스는 없습니다.

```sh
npx wrangler dev      # 내 컴퓨터에서 실행
npx wrangler deploy   # 배포
npm test              # 문제·보기·점수 로직 테스트
```

## 파일

- `public/app.js` 화면과 진행
- `public/logic.js` 문제, 오답 보기, 점수, 응원 문구
- `public/drag.js`, `public/tap.js` 카드 끌기와 누르기
- `public/drawings.js` 고슴도치, 도장, 아이콘 (직접 그린 SVG)
- `public/store.js` 최고 점수와 소리 설정 (브라우저 localStorage)
- `public/family.js` 패밀리 사이트 목록 닫기
- `public/privacy.html`, `public/terms.html` 개인정보처리방침, 이용약관
- `public/updates.html`, `public/updates.css` 패치노트

## 알아 둘 점

- 저장하는 정보나 외부 연결이 바뀌면 개인정보처리방침도 함께 고쳐야 합니다.
- 아래쪽 링크(푸터)는 `index.html`, `privacy.html`, `terms.html`, `updates.html` 네 곳에 같은 내용으로 있습니다.
- 모든 단은 ×1부터 ×9까지입니다. `logic.js`의 `LAST_MULTIPLIER`로 바꿀 수 있습니다.
- 한 단이 9문제라서, 섞어서 풀기 10문제에는 한 문제가 두 번 나옵니다. 연달아 나오지는 않습니다.
- "틀린 것만 다시 풀기"의 점수는 최고 점수로 저장하지 않습니다.

## 글꼴

주아체(BM JUA). SIL Open Font License 1.1로 상업적 이용이 가능합니다. 원문: `public/fonts/OFL.txt`
