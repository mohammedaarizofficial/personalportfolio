import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const LINKS = [
    { label: "Email", href: "mailto:mohd.aariz.official@gmail.com", external: false },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mohammedaariz/", external: true },
    { label: "GitHub", href: "https://github.com/mohammedaarizofficial", external: true },
    { label: "Instagram", href: "https://www.instagram.com/mohd.aarizzz/?hl=en", external: true },
];

function Footer() {
    return (
        <footer id="contact" className="border-t border-line py-16 sm:py-24">
            <div className="wrap">
                <SectionHeading index="03" title="Contact" />
                <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
                    {LINKS.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                target={link.external ? "_blank" : undefined}
                                rel={link.external ? "noopener noreferrer" : undefined}
                                className="group flex h-14 items-center justify-between border-b border-line text-lg transition-colors duration-150 ease-out-soft hover:text-accent"
                            >
                                {link.label}
                                <ArrowUpRight
                                    size={18}
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                    className="text-ink-3 transition-colors duration-150 ease-out-soft group-hover:text-accent"
                                />
                            </a>
                        </li>
                    ))}
                </ul>
                <p className="mt-16 font-mono text-xs text-ink-3">
                    © {new Date().getFullYear()} Mohammed Aariz
                </p>
            </div>
        </footer>
    );
}

export default Footer;
