type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return <div className="min-h-screen antialiased">{children}</div>;
}
