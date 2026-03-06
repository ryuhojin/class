import { redirect } from "next/navigation";
import { buildLoginPath } from "@/lib/auth/redirect";
import { getCurrentUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect(buildLoginPath("/dashboard"));
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="grain-panel mx-auto flex max-w-4xl flex-col gap-4 rounded-[32px] border border-[color:var(--border)] bg-[color:var(--panel)] p-8 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--accent-warm)]">
          Dashboard
        </p>
        <h1 className="text-4xl font-semibold tracking-[-0.05em]">
          인증 기반 보호 라우트가 연결되었습니다.
        </h1>
        <p className="text-base leading-8 text-[color:var(--muted)]">
          현재 로그인한 사용자는 {user.email ?? user.id} 입니다.
        </p>
      </div>
    </main>
  );
}
