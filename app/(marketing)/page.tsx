import { Eyebrow } from "@/components/ui/eyebrow";
import { SurfaceCard } from "@/components/ui/surface-card";
import { siteConfig } from "@/lib/site";

const overviewSections = [
  {
    title: "스터디 글",
    body: "각자 등록한 GitHub 레포의 특정 경로에서 Markdown 문서만 수집해 피드처럼 보여줍니다.",
  },
  {
    title: "진행 중 프로젝트",
    body: "멤버마다 여러 프로젝트 레포를 등록하고, 상태와 기술 스택을 함께 공유합니다.",
  },
  {
    title: "오늘의 활동",
    body: "등록된 레포에서 발생한 커밋만 집계해 오늘 활동한 멤버와 변경 라인 수를 보여줍니다.",
  },
];

const checkpoints = [
  "GitHub 전체 계정을 스캔하지 않고 등록된 레포만 동기화",
  "UI는 GitHub 실시간 호출이 아니라 앱 DB를 기준으로 렌더링",
  "모든 개발 단계에 unit, component, E2E 테스트 포함",
];

export default function MarketingHomePage() {
  return (
    <main className="min-h-screen px-6 py-8 sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 pb-10 pt-6">
        <SurfaceCard className="grain-panel grid gap-8 p-8 sm:p-10 lg:grid-cols-[1.35fr_0.9fr] lg:p-12">
          <div className="space-y-6">
            <Eyebrow>{siteConfig.eyebrow}</Eyebrow>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                {siteConfig.tagline}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-[color:var(--muted)] sm:text-lg">
                {siteConfig.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                className="rounded-full bg-[color:var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                href="/login"
              >
                GitHub 로그인 준비
              </a>
              <a
                className="rounded-full border border-[color:var(--border)] bg-white/60 px-5 py-3 text-sm font-semibold text-[color:var(--foreground)]"
                href="#overview"
              >
                MVP 구조 보기
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            <SurfaceCard className="bg-[color:var(--panel-strong)] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">
                Locked Direction
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[color:var(--muted)]">
                <li>Next.js App Router + TypeScript</li>
                <li>Supabase Auth / Postgres / RLS</li>
                <li>GitHub App + Webhook 중심 동기화</li>
                <li>Vitest + React Testing Library + Playwright</li>
              </ul>
            </SurfaceCard>

            <SurfaceCard className="bg-[color:var(--accent-strong)] p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">
                Phase 0
              </p>
              <p
                className="mt-3 text-2xl font-semibold leading-tight"
                data-testid="phase-overview"
              >
                스캐폴딩, 테스트 인프라, 초기 운영 문서까지 우선 고정합니다.
              </p>
            </SurfaceCard>
          </div>
        </SurfaceCard>

        <section
          id="overview"
          className="grid gap-4 lg:grid-cols-3"
          aria-label="서비스 개요"
        >
          {overviewSections.map((section) => (
            <SurfaceCard key={section.title} className="p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--accent-warm)]">
                Overview
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em]">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                {section.body}
              </p>
            </SurfaceCard>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <SurfaceCard className="p-7">
            <Eyebrow>Principles</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">
              방향이 흔들리지 않도록 초기에 잠그는 원칙
            </h2>
            <div className="mt-6 space-y-4">
              {checkpoints.map((checkpoint) => (
                <div
                  key={checkpoint}
                  className="rounded-2xl border border-[color:var(--border)] bg-white/70 px-4 py-4 text-sm leading-7 text-[color:var(--foreground)]"
                >
                  {checkpoint}
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard id="next-steps" className="p-7">
            <Eyebrow>Next Steps</Eyebrow>
            <div className="mt-4 space-y-4">
              {siteConfig.nextSteps.map((step, index) => (
                <div key={step} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 items-center justify-center rounded-full bg-[color:var(--accent)] text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <h2 className="text-lg font-semibold tracking-[-0.03em]">
                      {step}
                    </h2>
                  </div>
                  {index !== siteConfig.nextSteps.length - 1 ? (
                    <div className="dotted-rule" />
                  ) : null}
                </div>
              ))}
            </div>
          </SurfaceCard>
        </section>
      </div>
    </main>
  );
}
