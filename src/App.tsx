import "./App.css";
import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import MobileMenu from "./components/MobileMenu";
import Hero from "./components/Hero";

const Worksection = lazy(() => import("./components/Worksection"));
const Aboutmesection = lazy(() => import("./components/Aboutmesection"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  return (
    <div className="relative flex w-full flex-col overflow-x-clip">
      <Navbar />
      <MobileMenu />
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
