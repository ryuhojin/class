export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="grain-panel w-full max-w-lg rounded-[28px] border border-[color:var(--border)] bg-[color:var(--panel)] p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-warm)]">
          Not Found
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">
          찾는 페이지가 없습니다.
        </h1>
        <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
          라우트 구조가 아직 초기 단계라, 존재하지 않는 경로는 이 화면으로
          모입니다.
        </p>
      </div>
    </main>
  );
}
