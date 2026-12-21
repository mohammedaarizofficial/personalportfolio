import { ArrowUpRight } from "lucide-react";

interface ProjectcardProps {
    image: string;
    title: string;
    description: string;
    link: string;
}

function Projectcard({ image, title, description, link }: ProjectcardProps) {
    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-2xl border border-line bg-card p-2 transition-[background-color,border-color] duration-150 ease-out-soft hover:border-ink/20 hover:bg-white"
        >
            <img
                src={image}
                alt={`${title} screenshot`}
                loading="lazy"
                className="aspect-video w-full rounded-lg bg-raised object-cover object-top"
            />
            <div className="flex items-center justify-between gap-4 px-2 pb-2 pt-4">
                <div className="min-w-0">
                    <h3 className="text-xl font-medium leading-6">{title}</h3>
                    <p className="mt-1 text-sm leading-5 text-ink-2">{description}</p>
                </div>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-line text-ink-2 transition-colors duration-150 ease-out-soft group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only">Visit {title}</span>
                </span>
            </div>
        </a>
    );
}

export default Projectcard;
