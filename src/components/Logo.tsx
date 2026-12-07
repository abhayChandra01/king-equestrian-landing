type Tone = "ink" | "bg" | "pop";
const C: Record<Tone, string> = { ink: "#13281f", bg: "#f2ebdd", pop: "#c9a24a" };

/** The Kings Equestrian crest: a gold horse's head in a shield under a crown. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Mark({ className = "h-9 w-9", tone = "ink" }: { className?: string; tone?: Tone }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/crest-160.png" alt="" aria-hidden width={160} height={160} className={`${className} object-contain`} />
  );
}

export function Logo({ tone = "ink", className = "" }: { tone?: Tone; className?: string }) {
  const c = C[tone];
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark className="h-11 w-11" tone={tone} />
      <span className="flex flex-col leading-none" style={{ color: c }}>
        <span className="font-display text-[23px] font-semibold tracking-[-0.01em]">Kings</span>
        <span className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.32em] opacity-70">Equestrian</span>
      </span>
    </span>
  );
}
