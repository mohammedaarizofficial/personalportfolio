import Button from "./Button";
import logo from "../assets/logo.png";
import { Menu } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";

function Navbar() {
    const { setSidebarToggle } = useSidebar();

    return (
        <header className="sticky top-0 z-sticky-nav border-b border-rule bg-paper">
            <div className="container flex h-[72px] items-center justify-between gap-6">
                <a href="#home" className="flex items-center gap-3 no-underline" aria-label="Aariz, home">
                    <img src={logo} alt="" className="h-7 w-auto invert" />
                    <span className="font-display text-2xl leading-none lowercase">aariz</span>
                </a>

                <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
                    <a href="#home" className="link-line text-sm text-ink-2">home</a>
                    <a href="#work" className="link-line text-sm text-ink-2">work</a>
                    <a href="#aboutme" className="link-line text-sm text-ink-2">about me</a>
                    <a href="#contact" className="link-line text-sm text-ink-2">contact</a>
                </nav>

                <div className="flex items-center gap-3">
                    <Button variant="secondary" content="resume" small />
                    <button
                        type="button"
                        aria-label="Open menu"
                        onClick={()=>setSidebarToggle(true)}
                        className="inline-flex h-12 w-12 items-center justify-center rounded-pill text-ink transition-colors duration-[220ms] hover:bg-paper-2 active:bg-paper-3 md:hidden"
                    >
                        <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
