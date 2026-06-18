"use client"

import { Play, ChevronDown } from "lucide-react"

interface HeroSectionProps {
  onPlay: () => void
  playing: boolean
}

export function HeroSection({ onPlay, playing }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 text-center"
    >
      <p className="mb-6 font-mono text-[0.65rem] uppercase tracking-[0.6em] text-muted-foreground md:text-xs">
        Transmission // Night City
      </p>

      {/* Massive glowing logo */}
      <h1 className="select-none font-mono text-[26vw] font-bold leading-none tracking-tight text-foreground md:text-[18vw] lg:text-[15rem]">
        <span className="text-glow-cyan">FA</span>
        <span className="glitch-one inline-block text-neon-cyan text-glow-purple">1</span>
        <span className="text-glow-cyan">T</span>
      </h1>

      <p className="mt-2 font-mono text-sm uppercase tracking-[0.45em] text-foreground/90 md:text-base">
        Electronic Music Producer
      </p>
      <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.35em] text-neon-cyan/80 md:text-sm">
        Electronic <span className="text-muted-foreground">•</span> Dance-Pop{" "}
        <span className="text-muted-foreground">•</span> Future Bass
      </p>

      {/* Animated PLAY button */}
      <button
        type="button"
        onClick={onPlay}
        className="group relative mt-12 flex items-center gap-3 rounded-full border border-neon-cyan/40 bg-background/40 px-7 py-4 backdrop-blur-md transition-all duration-300 hover:border-neon-cyan box-glow-cyan"
      >
        <span className="absolute inset-0 -z-10 rounded-full bg-neon-cyan/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-neon-cyan text-primary-foreground">
          {!playing && (
            <span className="absolute inset-0 animate-[pulse-ring_2s_ease-out_infinite] rounded-full bg-neon-cyan/60" />
          )}
          {playing ? (
            <span className="flex items-end gap-0.5">
              <span className="h-3 w-0.5 animate-pulse bg-primary-foreground" />
              <span className="h-4 w-0.5 animate-pulse bg-primary-foreground [animation-delay:120ms]" />
              <span className="h-2 w-0.5 animate-pulse bg-primary-foreground [animation-delay:240ms]" />
            </span>
          ) : (
            <Play className="h-4 w-4 translate-x-px fill-current" />
          )}
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-foreground">
          {playing ? "Now Playing" : "Play Signal"}
        </span>
      </button>

      {/* Scroll indicator */}
      <a
        href="#release"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-neon-cyan"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.4em]">Scroll</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  )
}
