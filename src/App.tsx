import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CommandPalette } from "@/components/CommandPalette";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Experience } from "@/sections/Experience";
import { Yaqzan } from "@/sections/Yaqzan";
import { Projects } from "@/sections/Projects";
import { Skills } from "@/sections/Skills";
import { Philosophy } from "@/sections/Philosophy";
import { Writing } from "@/sections/Writing";
import { Contact } from "@/sections/Contact";

function Divider() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 sm:px-8" aria-hidden>
      <div className="h-px w-full hairline" />
    </div>
  );
}

function App() {
  return (
    <>
      <ScrollProgress />
      <CommandPalette />
      <Navbar />
      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Experience />
        <Divider />
        <Yaqzan />
        <Divider />
        <Projects />
        <Divider />
        <Skills />
        <Divider />
        <Philosophy />
        <Divider />
        <Writing />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
