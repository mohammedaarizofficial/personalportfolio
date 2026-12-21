import { ArrowUpRight } from "lucide-react";

interface ProjectcardProps {
  image: string;
  title: string;
  description: string;
  link: string;
  index: string;
}

function Projectcard({ image, title, description, link, index }: ProjectcardProps) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-carbon-raised
      transition-[border-color,background-color] duration-300 hover:border-white/25 hover:bg-carbon-high"
    >
      <div className="p-2">
        <div className="aspect-[16/10] overflow-hidden rounded-xl bg-carbon">
          <img
            src={image}
            alt={`${title} preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]"
          />
        </div>
      </div>
      <div className="flex items-end justify-between gap-4 px-5 pb-5 pt-4">
        <div>
          <div className="label text-snow-3">{index}</div>
          <h3 className="mt-1 text-2xl font-medium tracking-[-0.02em] text-snow">{title}</h3>
          <p className="mt-1 text-[0.9375rem] text-snow-2">{description}</p>
        </div>
        <span
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border border-white/20 px-4 text-sm font-medium text-snow
          transition-[background-color,color,border-color] duration-200 group-hover:border-signal group-hover:bg-signal group-hover:text-white"
        >
          Visit
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </span>
      </div>
    </a>
  );
}

export default Projectcard;
