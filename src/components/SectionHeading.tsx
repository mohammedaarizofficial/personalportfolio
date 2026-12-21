function SectionHeading({ index, title }: { index: string; title: string }) {
    return (
        <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs tabular-nums text-ink-3">{index}</span>
            <h2 className="text-[28px] font-medium leading-[1.15] tracking-[-0.02em] sm:text-4xl">{title}</h2>
        </div>
    );
}

export default SectionHeading;
