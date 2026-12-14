# 프로젝트 컨텍스트

## 기술스택
- Next.js 14, TypeScript, Prisma, PostgreSQL
- 테스트 : Jest + Testing Library

## 커밋규칙
- Conventional Commits 형식 필수 (feat/fix/docs/refactor/test)
- PR 제목도 동일한 형식 사용

## 코딩 컨벤션
- 함수는 화살표 함수 대신 named function 사용
- 에러는 반드시 커스텀 에러 클래스로 처리

## 금지사항
- '.env' 파일 커밋 절대 금지
- 'any'타입 사용 금지
- 'console.log' 대신 프로젝트 logger 모듈 사용