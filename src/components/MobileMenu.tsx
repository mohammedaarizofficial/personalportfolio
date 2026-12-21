import { useEffect } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";
import { NAV_LINKS } from "./navLinks";

function MobileMenu() {
  const { sidebarToggle, setSidebarToggle } = useSidebar();

  useEffect(() => {
    document.body.style.overflow = sidebarToggle ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSidebarToggle(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [sidebarToggle, setSidebarToggle]);

  const close = () => setSidebarToggle(false);

  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 z-40 bg-carbon/50 transition-opacity duration-300 md:hidden
        ${sidebarToggle ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />
      <aside
        aria-hidden={!sidebarToggle}
        inert={!sidebarToggle}
        className={`fixed right-0 top-0 z-50 flex h-dvh w-[min(88vw,380px)] flex-col bg-carbon px-6 pb-8 pt-5 text-snow md:hidden
        transition-transform duration-500 ease-out-quart ${sidebarToggle ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between">
          <span className="label text-snow-3">Menu</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="mt-10 flex flex-col" aria-label="Mobile">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.id}
              href={l.href}
              onClick={close}
              className="group flex items-baseline gap-4 border-b border-white/10 py-5 transition-colors hover:text-signal-soft"
            >
              <span className="label text-snow-3">0{i + 1}</span>
              <span className="text-3xl font-medium tracking-[-0.02em]">{l.label}</span>
            </a>
          ))}
        </nav>

        <a
          href="/MohammedAarizResumeCommon.pdf"
          download
          className="mt-auto inline-flex h-12 items-center justify-between rounded-full bg-snow px-6 font-medium text-carbon transition-colors hover:bg-signal hover:text-white"
        >
          Resume
          <ArrowUpRight size={18} strokeWidth={1.5} />
        </a>
      </aside>
    </>
  );
}

export default MobileMenu;
