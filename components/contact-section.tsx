"use client"

import { Music2, PlayCircle, Cloud, Mail } from "lucide-react"

import { Reveal } from "@/components/reveal"

const channels = [
  { name: "Spotify", handle: "@fa1t", href: "#", icon: Music2 },
  {
    name: "YouTube",
    handle: "@fai1tx",
    href: "https://www.youtube.com/@fai1tx-e7q?si=v67TTjnbZtNwQzzK",
    icon: PlayCircle,
  },
  {
    name: "SoundCloud",
    handle: "/fa1t-25557093",
    href: "https://soundcloud.com/fa1t-25557093?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    icon: Cloud,
  },
  {
    name: "Email",
    handle: "fa1t.zwerewich1@gmail.com",
    href: "mailto:fa1t.zwerewich1@gmail.com",
    icon: Mail,
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <Reveal className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-neon-cyan/80">Contact</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
          Tune in to the signal
        </h2>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-muted-foreground">
          Follow FA1T across the network, or reach out for bookings and collaborations.
        </p>
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
        {channels.map((c, i) => {
          const Icon = c.icon
          return (
            <Reveal key={c.name} delay={i * 90}>
              <a
                href={c.href}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card/50 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-neon-cyan/60 hover:box-glow-cyan"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neon-cyan/40 text-neon-cyan transition-colors group-hover:bg-neon-cyan group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold text-foreground">{c.name}</span>
                  <span className="block font-mono text-xs tracking-wide text-muted-foreground">{c.handle}</span>
                </span>
              </a>
            </Reveal>
          )
        })}
      </div>

      <footer className="mt-24 border-t border-border/50 pt-8 text-center">
        <p className="font-mono text-2xl font-bold tracking-[0.35em] text-foreground">
          FA<span className="text-glow-cyan text-neon-cyan">1</span>T
        </p>
        <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
          © {new Date().getFullYear()} FA1T — Transmitting from another world
        </p>
      </footer>
    </section>
  )
}
