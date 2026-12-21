import { useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";

export interface Certificate {
    image: string;
    title: string;
    kind: string;
}

function Certificates({ items }: { items: Certificate[] }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [active, setActive] = useState<Certificate | null>(null);

    const open = (item: Certificate) => {
        setActive(item);
        dialogRef.current?.showModal();
    };

    return (
        <>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {items.map((item) => (
                    <li key={item.title} className="flex">
                        <button
                            type="button"
                            onClick={() => open(item)}
                            className="group flex w-full flex-col rounded-xl border border-line bg-card p-2 text-left transition-[background-color,border-color] duration-150 ease-out-soft hover:border-ink/20 hover:bg-white"
                        >
                            <span className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-raised">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    className="h-full w-full object-contain p-2"
                                />
                                <Maximize2
                                    size={16}
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                    className="absolute right-2 top-2 text-ink-3 opacity-0 transition-opacity duration-150 ease-out-soft group-hover:opacity-100 group-focus-visible:opacity-100"
                                />
                            </span>
                            <span className="px-1 pb-1 pt-3">
                                <span className="block font-mono text-xs text-ink-3">{item.kind}</span>
                                <span className="mt-1 block text-sm leading-5">{item.title}</span>
                            </span>
                        </button>
                    </li>
                ))}
            </ul>

            <dialog
                ref={dialogRef}
                onClick={(e) => {
                    if (e.target === dialogRef.current) dialogRef.current?.close();
                }}
                onClose={() => setActive(null)}
                aria-label={active?.title ?? "Certificate"}
                className="m-auto max-h-[90dvh] max-w-[min(90vw,960px)] overflow-visible rounded-2xl bg-card p-2 backdrop:bg-ink/60"
            >
                {active && (
                    <>
                        <img
                            src={active.image}
                            alt={active.title}
                            className="max-h-[calc(90dvh-16px)] w-auto rounded-lg object-contain"
                        />
                        <button
                            type="button"
                            aria-label="Close"
                            onClick={() => dialogRef.current?.close()}
                            className="absolute -top-3 -right-3 flex size-9 items-center justify-center rounded-[10px] border border-line bg-card text-ink transition-colors duration-150 ease-out-soft hover:bg-raised"
                        >
                            <X size={18} strokeWidth={1.5} />
                        </button>
                    </>
                )}
            </dialog>
        </>
    );
}

export default Certificates;
