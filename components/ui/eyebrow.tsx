type EyebrowProps = {
  children: React.ReactNode;
};

export function Eyebrow({ children }: EyebrowProps) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--accent-warm)]">
      {children}
    </p>
  );
}
