export const siteConfig = {
  name: "class",
  eyebrow: "GitHub Linked Study Platform",
  tagline: "GitHub로 쓰고, 스터디에서 같이 본다.",
  description:
    "등록된 GitHub 레포의 글과 진행 중 프로젝트를 한 화면에서 공유하는 스터디 플랫폼의 초기 실행 기반입니다.",
  nextSteps: [
    "Supabase Auth와 기본 스키마를 연결합니다.",
    "GitHub App 설치 흐름과 repository connection 모델을 붙입니다.",
    "Markdown 동기화와 오늘의 활동 집계를 webhook 중심으로 구현합니다.",
  ],
} as const;
