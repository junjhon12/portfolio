import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <p className="text-xs font-semibold tracking-widest text-red-500 uppercase mb-6">
        Computer Science · Georgia State University · 2026
      </p>
      <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-tight">
        <AnimatedGradientText colorFrom="#ef4444" colorTo="#f97316" speed={1.2}>
          Quoc Bao Le
        </AnimatedGradientText>
      </h1>
      <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-lg leading-relaxed">
        Building for the web — frontend, backend, and everything between.
      </p>
      <div className="mt-10 flex gap-4 flex-wrap justify-center">
        <a
          href="#projects"
          className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-medium rounded-lg transition-colors text-sm"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 border border-border hover:border-red-500 text-foreground font-medium rounded-lg transition-colors text-sm"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}
