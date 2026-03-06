# class

GitHub 연동 기반 스터디 플랫폼 초기 설계 저장소입니다.

## 프로젝트 개요
- 사용자는 GitHub로 로그인합니다.
- 각 사용자는 스터디 글용 GitHub 레포지토리 1개를 등록할 수 있습니다.
- 각 사용자는 진행 중인 프로젝트 GitHub 레포지토리를 여러 개 등록할 수 있습니다.
- 플랫폼은 등록된 레포지토리만 동기화합니다.
- 스터디 글은 지정된 경로의 Markdown 문서만 수집합니다.
- 스터디 멤버들은 글, 진행 중 프로젝트, 오늘의 커밋 활동을 함께 볼 수 있습니다.

## 현재 상태
현재 저장소는 구현을 시작할 수 있는 최소 기반을 포함합니다.

- 방향 고정 문서: [AGENTS.md](./AGENTS.md)
- 개발 체크리스트: [checklist.md](./checklist.md)
- 설계 설명 문서: [docs/architecture.md](./docs/architecture.md)
- Next.js App Router 기반 초기 앱
- Vitest / React Testing Library / Playwright 기반 테스트 스캐폴딩

## MVP 범위
- GitHub 로그인
- 스터디 생성 및 참여
- 스터디 글 레포 등록
- 진행 중 프로젝트 레포 여러 개 등록
- Markdown 글 동기화 및 피드 노출
- 오늘 커밋한 멤버와 변경 라인 수 표시
- public repository만 지원

## 기술 방향
- Frontend/Backend: Next.js App Router + TypeScript
- Auth: Supabase Auth
- Database: Supabase Postgres
- Authorization: Supabase RLS
- GitHub 연동: GitHub App + Webhook
- 배포: Vercel
- 테스트: Vitest + React Testing Library + Playwright

## 문서 사용법

### AGENTS.md
제품 방향과 설계 원칙을 고정하는 문서입니다.

### checklist.md
개발 순서를 잘게 쪼개고, 각 단계별 테스트 요구사항을 관리하는 문서입니다.

### docs/architecture.md
도메인 모델, 사용자 흐름, 동기화 구조, API/DB 방향을 설명하는 설계 문서입니다.

## 개발 원칙
- GitHub 전체 계정을 스캔하지 않습니다.
- 사용자가 등록한 레포지토리만 읽습니다.
- UI는 GitHub 실시간 호출이 아니라 앱 DB를 기준으로 동작합니다.
- "오늘" 기준은 `Asia/Seoul`입니다.
- 모든 단계는 테스트와 함께 진행합니다.
- 화면 기능은 핵심 흐름에 대해 E2E 테스트를 포함합니다.

## 권장 시작 순서
1. `checklist.md`의 `Phase 0`부터 순서대로 진행합니다.
2. Supabase 프로젝트를 생성합니다.
3. GitHub App을 생성하고 public repo 읽기/웹훅 설정을 준비합니다.
4. `.env.example`를 참고해 환경변수를 채웁니다.
5. 테스트 환경을 먼저 확인한 뒤 기능 개발을 시작합니다.

## 로컬 실행
```bash
pnpm install
pnpm dev
```

브라우저에서 `http://localhost:3000`을 열면 초기 랜딩 페이지를 확인할 수 있습니다.

## 테스트 명령어
```bash
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
```

## 현재 구현 상태
- `Phase 0` 완료
- `Phase 1.1` 진행 중
- 로그인 페이지와 보호 라우트의 기본 구조가 추가되었습니다.
- 실제 GitHub OAuth 동작은 Supabase 프로젝트 값이 `.env.local`에 채워지면 활성화됩니다.

## 초기 구현 우선순위
1. 프로젝트 스캐폴딩
2. 테스트 환경 구축
3. Supabase Auth 및 기본 스키마
4. 스터디 생성/참여
5. 레포 연결
6. Markdown 동기화
7. 프로젝트 공유
8. 커밋 활동 집계

## 비고
- `2026-03-06` 기준 초기 배포는 Vercel을 전제로 합니다.
- 무료 구간 운영을 고려해 `GitHub webhook 중심`, `보정용 daily sync` 구조를 채택합니다.
