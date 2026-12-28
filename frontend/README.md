# FinSight Client

FinSight의 웹 프론트엔드입니다. 금융 뉴스 조회·검색·상세 화면과 퀴즈 학습(Explore) 화면을 제공합니다.

## Tech Stack

React 19, React Router, Create React App

## 실행

```bash
npm install
npm start        # http://localhost:3000
```

프로덕션 빌드는 `npm run build`로 만들며, 결과는 `build/`에 생성됩니다.

## 백엔드 연결

| 화면 | 호출 코드 | 서버 | 기본 주소 |
| --- | --- | --- | --- |
| 뉴스 | `src/api/news.js` | 이 레포의 FastAPI 서버 | `http://localhost:8000` |
| 퀴즈(Explore) | `src/api/explore.js` | 퀴즈·로그인 서버 (이 레포에 없음) | `http://localhost:3000` |

`REACT_APP_API_BASE`를 지정하면 두 주소가 모두 그 값으로 바뀝니다.

## 구조

```
src/
├── api/          # 백엔드 호출
├── components/   # news, explore 컴포넌트
├── pages/        # 라우트별 화면
└── App.js        # 라우팅
```
