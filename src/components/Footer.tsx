import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./Icons";

function Footer() {
    return (
        <footer id="contact" className="py-[var(--section-gap-s)]">
            <div className="container flex flex-col gap-[var(--space-2xl)]">
                <div className="flex flex-col gap-[var(--space-lg)]">
                    <h2 className="max-w-[18ch]">contact me</h2>
                    <a
                        href="mailto:mohd.aariz.official@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-line w-fit max-w-full whitespace-nowrap font-display text-[length:clamp(1.125rem,5.2vw,3.75rem)] leading-[1.05] tracking-[var(--tracking-display)] text-ink"
                    >
                        mohd.aariz.official@gmail.com
                    </a>
                </div>

                <div className="flex flex-col gap-[var(--space-lg)] border-t border-rule pt-[var(--space-lg)] sm:flex-row sm:items-center sm:justify-between">
                    <ul className="m-0 flex list-none flex-wrap items-center gap-3 p-0">
                        <li>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <a href="mailto:mohd.aariz.official@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email Mohammed Aariz" className="inline-flex h-12 w-12 items-center justify-center rounded-pill text-ink-2 shadow-[inset_0_0_0_1px_var(--color-rule-2)] transition-colors duration-[220ms] hover:bg-paper-2 hover:text-ink active:bg-paper-3">
                                        <Mail size={20} strokeWidth={1.5} aria-hidden="true" />
                                    </a>
                                </TooltipTrigger>
                                <TooltipContent className="rounded-md border border-rule-2 bg-paper-3 text-ink" arrowClassName="bg-paper-3 fill-paper-3">
                                    Mail
                                </TooltipContent>
                            </Tooltip>
                        </li>
                        <li>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <a href="https://www.instagram.com/mohd.aarizzz/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-12 w-12 items-center justify-center rounded-pill text-ink-2 shadow-[inset_0_0_0_1px_var(--color-rule-2)] transition-colors duration-[220ms] hover:bg-paper-2 hover:text-ink active:bg-paper-3">
                                        <InstagramIcon />
                                    </a>
                                </TooltipTrigger>
                                <TooltipContent className="rounded-md border border-rule-2 bg-paper-3 text-ink" arrowClassName="bg-paper-3 fill-paper-3">
                                    Instagram
                                </TooltipContent>
                            </Tooltip>
                        </li>
                        <li>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <a href="https://www.linkedin.com/in/mohammedaariz/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-12 w-12 items-center justify-center rounded-pill text-ink-2 shadow-[inset_0_0_0_1px_var(--color-rule-2)] transition-colors duration-[220ms] hover:bg-paper-2 hover:text-ink active:bg-paper-3">
                                        <LinkedinIcon />
                                    </a>
                                </TooltipTrigger>
                                <TooltipContent className="rounded-md border border-rule-2 bg-paper-3 text-ink" arrowClassName="bg-paper-3 fill-paper-3">
                                    LinkedIn
                                </TooltipContent>
                            </Tooltip>
                        </li>
                        <li>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <a href="https://github.com/mohammedaarizofficial" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex h-12 w-12 items-center justify-center rounded-pill text-ink-2 shadow-[inset_0_0_0_1px_var(--color-rule-2)] transition-colors duration-[220ms] hover:bg-paper-2 hover:text-ink active:bg-paper-3">
                                        <GithubIcon />
                                    </a>
                                </TooltipTrigger>
                                <TooltipContent className="rounded-md border border-rule-2 bg-paper-3 text-ink" arrowClassName="bg-paper-3 fill-paper-3">
                                    GitHub
                                </TooltipContent>
                            </Tooltip>
                        </li>
                    </ul>
                    <p className="text-sm text-muted">© {new Date().getFullYear()} Mohammed Aariz</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
