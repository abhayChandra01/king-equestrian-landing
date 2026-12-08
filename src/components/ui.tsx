import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { inr } from "@/lib/data";

type Variant = "accent" | "ink" | "bg" | "pop" | "ghost" | "ghost-light";

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
  icon?: boolean;
};

const variants: Record<Variant, string> = {
  accent: "bg-accent text-bg hover:bg-accent-deep",
  ink: "bg-ink text-bg hover:bg-hunter",
  bg: "bg-bg text-ink hover:bg-paper",
  pop: "bg-pop text-ink hover:bg-[#d8b45f]",
  ghost: "border border-ink/25 text-ink hover:border-ink hover:bg-ink/[0.03]",
  "ghost-light": "border border-bg/30 text-bg hover:border-bg/80 hover:bg-bg/[0.06]",
};

/** A squared, stitched-edge button with an arrow that slides through on hover. */
export function Button({ href, children, variant = "accent", size = "md", className = "", external, icon = true }: BtnProps) {
  const cls = `press group/btn inline-flex items-center justify-center gap-2.5 rounded-[4px] font-semibold tracking-[0.01em] ${size === "lg" ? "h-14 px-7 text-[16px]" : "h-12 px-5 text-[15px]"} ${variants[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="relative -mr-1 grid h-5 w-5 place-items-center overflow-hidden">
          <ArrowRight size={17} className="transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/btn:translate-x-5" />
          <ArrowRight size={17} className="absolute -translate-x-5 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/btn:translate-x-0" />
        </span>
      )}
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function SampleTag({ className = "", dark }: { className?: string; dark?: boolean }) {
  return (
    <span
      title="Sample price. Confirm with Kings Equestrian before publishing."
      className={`inline-flex items-center rounded-[3px] border border-dashed px-1.5 py-[1px] font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] ${dark ? "border-pop/60 text-pop" : "border-accent/50 text-accent"} ${className}`}
    >
      Sample
    </span>
  );
}

export function Price({ value, unit, was, sample, className = "", dark }: { value?: number; unit?: string; was?: number; sample?: boolean; className?: string; dark?: boolean }) {
  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 ${className}`}>
      <span className="font-display text-[1.6em] font-semibold leading-none tabular">{value === undefined ? "Get in touch" : inr(value)}</span>
      {was && <span className={`text-[0.85em] line-through ${dark ? "text-bg/40" : "text-muted"}`}>{inr(was)}</span>}
      {unit && <span className={`text-[0.85em] ${dark ? "text-bg/60" : "text-muted"}`}>{unit}</span>}
      {sample && <SampleTag dark={dark} />}
    </span>
  );
}

/** Small-caps label between two hairlines, like a show programme. */
export function Eyebrow({ children, className = "", dark }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] ${dark ? "text-pop" : "text-accent"} ${className}`}>
      <span className="h-px w-7 bg-current opacity-60" />
      {children}
    </p>
  );
}

/** Arena letter in a little marker board, used as a section number. */
export function Marker({ l, dark }: { l: string; dark?: boolean }) {
  return (
    <span className={`inline-grid h-11 w-9 place-items-center rounded-[3px] font-display text-[22px] font-bold ${dark ? "bg-bg text-ink" : "bg-ink text-bg"}`}>
      {l}
    </span>
  );
}
