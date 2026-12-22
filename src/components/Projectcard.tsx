interface ProjectcardProps {
    image: string,
    title: string,
    description: string
    link: string
}

function Projectcard({ image, title, description, link }: ProjectcardProps) {
    return (
        <article className="well flex h-full flex-col gap-[var(--space-lg)] p-[var(--space-md)]">
            <div className="aspect-[16/10] overflow-hidden rounded-[6px] border border-rule bg-paper">
                <img src={image} alt={`${title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />
            </div>
            <div className="flex flex-1 flex-col justify-between gap-[var(--space-lg)] px-[var(--space-xs)] pb-[var(--space-xs)]">
                <div className="flex flex-col gap-[var(--space-xs)]">
                    <h3>{title}</h3>
                    <p className="text-ink-2">{description}</p>
                </div>
                <div>
                    <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn--secondary btn--small" aria-label={`Visit ${title}`}>
                        visit
                    </a>
                </div>
            </div>
        </article>
    );
}

export default Projectcard;
