import { GitHubSignInButton } from "@/components/auth/github-sign-in-button";

type LoginPanelProps = {
  isSupabaseConfigured: boolean;
  nextPath: string;
};

export function LoginPanel({
  isSupabaseConfigured,
  nextPath,
}: LoginPanelProps) {
  return (
    <div className="grain-panel w-full max-w-xl rounded-[32px] border border-[color:var(--border)] bg-[color:var(--panel)] p-8 sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--accent-warm)]">
        Sign In
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em]">
        GitHub 계정으로 스터디에 참여합니다.
      </h1>
      <p className="mt-4 text-sm leading-7 text-[color:var(--muted)] sm:text-base">
        인증은 Supabase Auth를 통해 관리하고, 실제 repository 권한은 이후
        GitHub App 설치 단계에서 분리합니다.
      </p>

      <div className="mt-8 space-y-4">
        <GitHubSignInButton nextPath={nextPath} />
        <p className="text-sm leading-6 text-[color:var(--muted)]">
          {isSupabaseConfigured
            ? "현재 환경변수가 준비되어 있어 GitHub OAuth를 시작할 수 있습니다."
            : "현재는 NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_APP_URL이 설정되지 않아 버튼이 비활성화되어 있습니다."}
        </p>
      </div>
    </div>
  );
}
