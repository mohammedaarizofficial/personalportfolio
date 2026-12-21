import type { ReactNode } from "react";

interface Props {
  index: string;
  label: string;
  title: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}

/** Sector marker + heading, used at the top of every section. */
function SectionHeading({ index, label, title, tone = "light", className = "" }: Props) {
  const dark = tone === "dark";
  return (
    <div className={className}>
      <div className={`label flex items-center gap-3 ${dark ? "text-snow-2" : "text-ink-2"}`}>
        <span className="text-signal-soft font-medium" style={{ color: dark ? undefined : "var(--color-signal)" }}>
          {index}
        </span>
        <span className={`h-px w-8 ${dark ? "bg-white/20" : "bg-ink/20"}`} />
        <span>{label}</span>
      </div>
      <h2
        className={`mt-5 text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.03em] ${
          dark ? "text-snow" : "text-ink"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

export default SectionHeading;
