import type { ReactNode } from "react";

type Variant = "solid" | "outline" | "signal" | "outline-dark";

interface ButtonProps {
  variant?: Variant;
  href: string;
  children: ReactNode;
  download?: boolean;
  external?: boolean;
  size?: "sm" | "md";
  className?: string;
}

const variants: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-signal",
  signal: "bg-signal text-white hover:bg-[#b80c00]",
  outline: "border border-ink/20 text-ink hover:bg-ink hover:text-paper hover:border-ink",
  "outline-dark": "border border-white/20 text-snow hover:bg-snow hover:text-carbon hover:border-snow",
};

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.9375rem]",
};

function Button({ variant = "solid", href, children, download, external, size = "md", className = "" }: ButtonProps) {
  return (
    <a
      href={href}
      download={download}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap
        transition-[background-color,color,border-color,transform] duration-200 ease-out-quart active:scale-[0.97]
        ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export default Button;
