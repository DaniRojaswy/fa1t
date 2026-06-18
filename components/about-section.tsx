"use client"

import { Reveal } from "@/components/reveal"

const stats = [
  { value: "48M+", label: "Streams" },
  { value: "32", label: "Releases" },
  { value: "12", label: "Countries Toured" },
]

export function AboutSection() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-neon-cyan/80">About FA1T</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-6xl">
              Signals from another world
            </h2>
            <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
              <p>
                FA1T is an electronic music producer building cinematic worlds out of sound. Raised between empty
                highways and glowing skylines, the project began as late-night experiments — fragments of melody
                recorded on a phone, layered until they felt like memories from a city that doesn&apos;t exist yet.
              </p>
              <p>
                Blending <span className="text-neon-cyan">electronic</span>,{" "}
                <span className="text-neon-cyan">dance-pop</span> and{" "}
                <span className="text-neon-cyan">future bass</span>, FA1T&apos;s sound is built around emotion: rain
                on neon, distance, longing, and the quiet hope inside a synth line. Every track is designed to feel
                like a transmission — a signal reaching across the dark.
              </p>
              <p>
                The vision is simple and endless: turn listening into an experience. Not just songs, but places you
                can step inside.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-2xl border border-border box-glow-cyan">
              <img
                src="/images/gallery-portrait.png"
                alt="Portrait of the electronic music producer FA1T lit by neon"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-border bg-card/50 p-4 text-center backdrop-blur-md"
                >
                  <p className="text-2xl font-bold text-neon-cyan text-glow-cyan md:text-3xl">{s.value}</p>
                  <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
