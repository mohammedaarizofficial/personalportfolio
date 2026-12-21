import { lazy, Suspense, useEffect } from "react";
import { X } from "lucide-react";
import { useSidebar } from "./context/SidebarContext";
import Navbar from "./components/Navbar";
import { NAV_LINKS } from "./lib/nav";
import Hero from "./components/Hero";

const Worksection = lazy(() => import("./components/Worksection"));
const Aboutmesection = lazy(() => import("./components/Aboutmesection"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  const { sidebarToggle, setSidebarToggle } = useSidebar();

  useEffect(() => {
    document.body.style.overflow = sidebarToggle ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [sidebarToggle]);

  return (
    <div className="relative flex w-full flex-col">
      <Navbar />

      {/* Mobile menu */}
      <div
        onClick={() => setSidebarToggle(false)}
        className={`fixed inset-0 z-40 bg-ink/30 transition-opacity duration-300 ease-out-soft sm:hidden ${
          sidebarToggle ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        aria-hidden={!sidebarToggle}
        className={`fixed right-0 top-0 z-50 flex h-dvh w-64 flex-col border-l border-line bg-bg p-5 transition-transform duration-300 ease-out-soft sm:hidden ${
          sidebarToggle ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setSidebarToggle(false)}
          className="mb-4 flex size-9 items-center justify-center self-end rounded-[10px] text-ink-2 transition-colors duration-150 ease-out-soft hover:bg-raised"
        >
          <X size={18} strokeWidth={1.5} />
        </button>
        <nav className="flex flex-col gap-1" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={sidebarToggle ? 0 : -1}
              onClick={() => setSidebarToggle(false)}
              className="flex h-11 items-center rounded-[10px] px-3 text-base text-ink transition-colors duration-150 ease-out-soft hover:bg-raised"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </aside>

      <main>
        <Hero />
        <Suspense>
          <Worksection />
        </Suspense>
        <Suspense>
          <Aboutmesection />
        </Suspense>
      </main>
      <Suspense>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
