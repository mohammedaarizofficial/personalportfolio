import { Menu } from "lucide-react";
import Button from "./Button";
import logo from "../assets/logo-mark.png";
import resume from "../../public/MohammedAarizResumeCommon.pdf";
import { useSidebar } from "@/context/SidebarContext";
import { NAV_LINKS } from "@/lib/nav";

function Navbar() {
    const { setSidebarToggle } = useSidebar();

    return (
        <header className="sticky top-0 z-30 border-b border-line bg-bg">
            <div className="wrap flex h-16 items-center justify-between">
                <a href="#home" className="flex items-center gap-2" aria-label="Aariz, back to top">
                    <img src={logo} alt="" className="h-5 w-auto" />
                    <span className="text-lg font-semibold leading-none">Aariz</span>
                </a>

                <nav className="hidden items-center gap-8 sm:flex" aria-label="Main">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-[15px] text-ink-2 transition-colors duration-150 ease-out-soft hover:text-ink"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <Button variant="secondary" size="sm" href={resume} download>
                        Resume
                    </Button>
                    <button
                        type="button"
                        aria-label="Open menu"
                        onClick={() => setSidebarToggle(true)}
                        className="flex size-9 items-center justify-center rounded-[10px] text-ink-2 transition-colors duration-150 ease-out-soft hover:bg-raised sm:hidden"
                    >
                        <Menu size={18} strokeWidth={1.5} />
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
