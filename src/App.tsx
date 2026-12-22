import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const Worksection = lazy(() => import("./components/Worksection"));
const Aboutmesection = lazy(() => import("./components/Aboutmesection"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Suspense>
          <Worksection />
          <Aboutmesection />
        </Suspense>
      </main>
      <Suspense>
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
