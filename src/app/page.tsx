import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Projects />
      <About />
      <Contact />
      <footer className="pb-12 text-center text-xs text-muted-foreground">
        © 2026 Quoc Bao Le
      </footer>
    </main>
  );
}
