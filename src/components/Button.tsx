import resume from "../../public/MohammedAarizResumeCommon.pdf";

interface ButtonProps {
    variant: "primary" | "secondary"
    content: string
    href?: string
    small?: boolean
}

/** A pill link. Without an href it is the resume download. */
function Button({ variant, content, href, small }: ButtonProps) {
    const classes = `btn btn--${variant}${small ? " btn--small" : ""}`;
    if (href) {
        return (
            <a href={href} className={classes}>
                {content}
            </a>
        );
    }
    return (
        <a href={resume} download className={classes}>
            {content}
        </a>
    );
}

export default Button;
