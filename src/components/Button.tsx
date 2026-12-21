import type { ReactNode } from "react";

interface ButtonProps {
    variant?: "primary" | "secondary";
    size?: "sm" | "md";
    href: string;
    download?: boolean;
    external?: boolean;
    children: ReactNode;
}

const base =
    "inline-flex items-center justify-center gap-2 rounded-[10px] font-medium whitespace-nowrap " +
    "transition-[background-color,border-color,transform] duration-150 ease-out-soft active:scale-[0.98]";

const variants = {
    primary: "bg-accent text-white hover:bg-accent-hover",
    secondary: "bg-card text-ink border border-line hover:bg-raised",
};

const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-5 text-[15px]",
};

function Button({ variant = "primary", size = "md", href, download, external, children }: ButtonProps) {
    return (
        <a
            href={href}
            download={download}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={`${base} ${variants[variant]} ${sizes[size]}`}
        >
            {children}
        </a>
    );
}

export default Button;
