"use client";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="grain-panel w-full max-w-xl rounded-[28px] border border-[color:var(--border)] bg-[color:var(--panel)] p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-warm)]">
          Unexpected Error
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">
          문제가 발생했지만 앱 상태는 유지하고 있습니다.
        </h1>
        <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
          현재 단계에서는 에러를 복구 가능한 경로로 처리합니다. 같은 작업을 다시
          시도하거나, 반복되면 콘솔 로그와 함께 원인을 좁히면 됩니다.
        </p>
        <pre className="mt-6 overflow-x-auto rounded-2xl bg-[color:var(--panel-strong)] p-4 text-xs leading-6 text-[color:var(--muted)]">
          {error.message}
        </pre>
        <button
          className="mt-6 rounded-full bg-[color:var(--accent)] px-5 py-3 text-sm font-semibold text-white"
          onClick={reset}
          type="button"
        >
          다시 시도
        </button>
      </div>
    </main>
  );
}
