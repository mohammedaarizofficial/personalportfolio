import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Download } from "lucide-react";
import Button from "./Button";
import logo from "../assets/logo.png";
import { NAV_LINKS } from "./navLinks";
import { useSidebar } from "@/context/SidebarContext";

function Navbar() {
  const { setSidebarToggle } = useSidebar();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = NAV_LINKS[0].id;
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = NAV_LINKS[NAV_LINKS.length - 1].id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-[background-color,border-color] duration-300 border-b
      ${scrolled ? "bg-paper/95 backdrop-blur-sm border-ink/10" : "bg-paper border-transparent"}`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5" aria-label="Aariz, home">
          <img src={logo} alt="" className="h-7 w-auto" />
          <span className="text-lg font-semibold tracking-[0.02em]">AARIZ</span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={l.href}
              aria-current={active === l.id ? "page" : undefined}
              className={`relative px-4 py-2 text-[0.9375rem] transition-colors duration-200
                ${active === l.id ? "text-ink" : "text-ink-2 hover:text-ink"}`}
            >
              {l.label}
              <span
                className={`absolute left-4 right-4 -bottom-0.5 h-0.5 rounded-full bg-signal origin-left transition-transform duration-300 ease-out-quart
                ${active === l.id ? "scale-x-100" : "scale-x-0"}`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href="/MohammedAarizResumeCommon.pdf" download size="sm" variant="outline">
            <Download size={16} strokeWidth={1.5} />
            Resume
          </Button>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setSidebarToggle(true)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-ink/5 transition-colors"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
