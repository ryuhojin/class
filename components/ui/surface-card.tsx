type SurfaceCardProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export function SurfaceCard({
  children,
  className = "",
  id,
}: SurfaceCardProps) {
  return (
    <div
      className={`rounded-[28px] border border-[color:var(--border)] bg-[color:var(--panel)] ${className}`.trim()}
      id={id}
    >
      {children}
    </div>
  );
}
