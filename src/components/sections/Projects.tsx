"use client";

import { MagicCard } from "@/components/ui/magic-card";

const projects = [
  {
    title: "Pokémon Roguelike Game",
    description:
      "Browser-based infinite-progression roguelike built with modern web standards. Features card-based starter selection and localStorage-persisted game state.",
    tech: ["React 19", "TypeScript", "Zustand", "Tailwind CSS 4", "Vite"],
    url: "https://junjhon12.github.io/React-Pokemon/",
  },
  {
    title: "Downward Hellwhole Retro JRPG",
    description:
      "Turn-based JRPG inspired by Persona and SMT featuring elemental combat, demon battles, and progression systems. Built entirely in vanilla JavaScript — no game engine.",
    tech: ["HTML5", "JavaScript", "CSS3"],
    url: "https://junjhon12.github.io/Downward-Hellwhole-Retro-JRPG/",
  },
  {
    title: "HealthMe Telehealth Platform",
    description:
      "Telehealth platform connecting patients with providers via video consultations, AI symptom analysis, and secure real-time messaging.",
    tech: ["Node.js", "Express", "MongoDB", "Socket.io", "OpenAI", "Twilio"],
    url: "https://healthme-496r.onrender.com/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
          Projects
        </h2>
        <p className="text-muted-foreground mb-12">
          A selection of things I&apos;ve built.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <MagicCard
              key={project.title}
              className="rounded-xl cursor-pointer"
              gradientColor="#2a0505"
              gradientFrom="#ef4444"
              gradientTo="#7f1d1d"
            >
              <div className="p-6 flex flex-col min-h-[260px]">
                <h3 className="text-base font-semibold mb-3">{project.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-sm text-red-500 hover:text-red-400 transition-colors"
                >
                  View Project →
                </a>
              </div>
            </MagicCard>
          ))}
        </div>
      </div>
    </section>
  );
}
