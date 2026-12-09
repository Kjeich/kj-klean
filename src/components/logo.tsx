export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3 text-fg">
      <svg viewBox="0 0 32 32" className="size-11 shrink-0 text-primary" aria-hidden="true">
        <path
          d="M16 2.4 29.2 16 16 29.6 2.8 16Z"
          fill="currentColor"
          stroke="var(--color-accent)"
          strokeWidth="1.15"
        />
        <text
          x="16"
          y="18.7"
          textAnchor="middle"
          fill="var(--color-primary-fg)"
          fontFamily="Georgia, 'Iowan Old Style', serif"
          fontSize="11"
          fontStyle="italic"
          fontWeight="700"
        >
          KJ
        </text>
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl">KJ Klean</span>
        <span className="mt-1 text-sm uppercase tracking-brand text-muted">Omaha</span>
      </span>
    </a>
  );
}
