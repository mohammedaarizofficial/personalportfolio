import type { ComponentType, SVGProps } from "react";
import { Mail, ArrowUpRight } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type IconType = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

const LINKS: { name: string; href: string; Icon: IconType; handle: string; external?: boolean }[] = [
  { name: "Email", href: "mailto:mohd.aariz.official@gmail.com", Icon: Mail as IconType, handle: "mohd.aariz.official@gmail.com" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mohammedaariz/", Icon: LinkedinIcon, handle: "in/mohammedaariz", external: true },
  { name: "GitHub", href: "https://github.com/mohammedaarizofficial", Icon: GithubIcon, handle: "mohammedaarizofficial", external: true },
  { name: "Instagram", href: "https://www.instagram.com/mohd.aarizzz/?hl=en", Icon: InstagramIcon, handle: "@mohd.aarizzz", external: true },
];

function Footer() {
  return (
    <footer id="contact" className="bg-carbon text-snow">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <Reveal>
          <SectionHeading index="S3" label="Contact" title={<>Contact me</>} tone="dark" />
        </Reveal>

        <Reveal delay={0.08} className="mt-14">
          <ul className="border-t border-white/10">
            {LINKS.map(({ name, href, Icon, handle, external }) => (
              <li key={name} className="border-b border-white/10">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 py-6 transition-colors duration-200 hover:text-signal-soft md:gap-8 md:py-8"
                    >
                      <Icon size={22} strokeWidth={1.5} className="shrink-0 text-snow-3 transition-colors group-hover:text-signal-soft" />
                      <span className="text-[clamp(1.5rem,3.6vw,2.75rem)] font-medium tracking-[-0.025em]">{name}</span>
                      <span className="label ml-auto hidden text-snow-3 sm:block">{handle}</span>
                      <ArrowUpRight
                        size={24}
                        strokeWidth={1.5}
                        className="ml-auto shrink-0 text-snow-3 transition-[transform,color] duration-300 ease-out-quart group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal-soft sm:ml-0"
                      />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent className="rounded-md bg-snow px-3 py-1.5 text-sm text-carbon" arrowClassName="bg-snow fill-snow">
                    {name}
                  </TooltipContent>
                </Tooltip>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="label mt-16 flex flex-col justify-between gap-2 text-snow-3 sm:flex-row">
          <span>© {new Date().getFullYear()} Mohammed Aariz</span>
          <a href="#home" className="transition-colors hover:text-snow">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
