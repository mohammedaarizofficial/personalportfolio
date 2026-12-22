import "./App.css";
import { X } from "lucide-react";
import { useSidebar } from "./context/SidebarContext";
import { lazy, Suspense, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const Worksection = lazy(() => import("./components/Worksection"));
const Aboutmesection = lazy(() => import("./components/Aboutmesection"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
    const { sidebarToggle, setSidebarToggle } = useSidebar();

    useEffect(() => {
        document.body.style.overflow = sidebarToggle ? "hidden" : "";
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSidebarToggle(false);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [sidebarToggle, setSidebarToggle]);

    return (
        <div className="relative flex w-full flex-col">
            <Navbar />

            {/* Mobile menu: clipped by its own fixed frame so the closed drawer never widens the page */}
            <div className="pointer-events-none fixed inset-0 z-modal overflow-hidden md:hidden">
                <div
                    onClick={()=>setSidebarToggle(false)}
                    className={`absolute inset-0 bg-paper/70 transition-opacity duration-[220ms] ${
                        sidebarToggle ? "pointer-events-auto opacity-100" : "opacity-0"
                    }`}
                />
                <aside
                    aria-hidden={!sidebarToggle}
                    inert={!sidebarToggle}
                    className={`pointer-events-auto absolute right-0 top-0 flex h-dvh w-[min(86vw,22rem)] flex-col border-l border-rule bg-paper-2 p-6 transition-transform duration-[420ms] ease-out ${
                        sidebarToggle ? "translate-x-0" : "translate-x-full"
                    }`}
                >
                    <div className="flex justify-end">
                        <button
                            type="button"
                            aria-label="Close menu"
                            onClick={()=>setSidebarToggle(false)}
                            className="inline-flex h-12 w-12 items-center justify-center rounded-pill text-ink transition-colors duration-[220ms] hover:bg-paper-3 active:bg-rule"
                        >
                            <X size={22} strokeWidth={1.5} aria-hidden="true" />
                        </button>
                    </div>
                    <nav className="mt-6 flex flex-col" aria-label="Mobile">
                        <a href="#home" onClick={()=>setSidebarToggle(false)} className="border-b border-rule py-5 font-display text-4xl leading-none no-underline lowercase transition-colors duration-[220ms] hover:text-accent">home</a>
                        <a href="#work" onClick={()=>setSidebarToggle(false)} className="border-b border-rule py-5 font-display text-4xl leading-none no-underline lowercase transition-colors duration-[220ms] hover:text-accent">work</a>
                        <a href="#aboutme" onClick={()=>setSidebarToggle(false)} className="border-b border-rule py-5 font-display text-4xl leading-none no-underline lowercase transition-colors duration-[220ms] hover:text-accent">about me</a>
                        <a href="#contact" onClick={()=>setSidebarToggle(false)} className="border-b border-rule py-5 font-display text-4xl leading-none no-underline lowercase transition-colors duration-[220ms] hover:text-accent">contact</a>
                    </nav>
                </aside>
            </div>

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
