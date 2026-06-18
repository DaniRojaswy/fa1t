"use client"

import { useEffect, useState } from "react"
import { Play, Pause, FileText, X } from "lucide-react"
import { Reveal } from "@/components/reveal"

const TRACK_LENGTH = 214 // seconds (3:34)

const lyrics = [
  "Neon bleeding through the rain,",
  "a signal cutting through the grey.",
  "I'm transmitting from another world,",
  "every heartbeat a frequency.",
  "",
  "Hold the line, don't let it fade —",
  "we are echoes in the haze.",
  "Cross the static, find my voice,",
  "in the wires we'll always stay.",
]

const platforms = [
  { name: "Spotify", href: "#" },
  { name: "Apple Music", href: "#" },
  { name: "SoundCloud", href: "#" },
  { name: "YouTube", href: "#" },
]

function format(t: number) {
  const m = Math.floor(t / 60)
  const s = Math.floor(t % 60)
  return `${m}:${s.toString().padStart(2, "0")}`
}

interface LatestReleaseProps {
  playing: boolean
  progress: number
  onToggle: () => void
  onSeek: (seconds: number) => void
}

export function LatestRelease({ playing, progress, onToggle, onSeek }: LatestReleaseProps) {
  const [showLyrics, setShowLyrics] = useState(false)

  useEffect(() => {
    if (!showLyrics) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShowLyrics(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [showLyrics])

  const pct = (progress / TRACK_LENGTH) * 100

  return (
    <section id="release" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-neon-cyan/80">Latest Release</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-6xl">Signal</h2>
      </Reveal>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="group relative aspect-square w-full overflow-hidden rounded-2xl border border-border box-glow-cyan">
            <img
              src="/images/release-signal.png"
              alt="Album artwork for the single Signal by FA1T"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            <button
              type="button"
              onClick={onToggle}
              aria-label={playing ? "Pause" : "Play"}
              className="absolute bottom-5 right-5 flex h-16 w-16 items-center justify-center rounded-full bg-neon-cyan text-primary-foreground shadow-lg transition-transform hover:scale-110"
            >
              {playing ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 translate-x-px fill-current" />}
            </button>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="flex flex-col gap-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">Single — 2026</p>
              <h3 className="mt-2 text-3xl font-semibold text-foreground">Signal</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                A cinematic future-bass transmission built from rain-soaked synths and distant city noise — the
                opening signal of FA1T&apos;s new chapter.
              </p>
            </div>

            {/* embedded player */}
            <div className="rounded-xl border border-border bg-card/60 p-5 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onToggle}
                  aria-label={playing ? "Pause" : "Play"}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neon-cyan text-primary-foreground transition-transform hover:scale-105"
                >
                  {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 translate-x-px fill-current" />}
                </button>
                <div className="flex-1">
                  <div className="flex items-center justify-between font-mono text-[0.7rem] text-muted-foreground">
                    <span>FA1T — Signal</span>
                    <span>
                      {format(progress)} / {format(TRACK_LENGTH)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={TRACK_LENGTH}
                    value={progress}
                    onChange={(e) => onSeek(Number(e.target.value))}
                    aria-label="Seek"
                    className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full outline-none [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-neon-cyan"
                    style={{
                      background: `linear-gradient(to right, var(--neon-cyan) ${pct}%, oklch(0.3 0.04 264) ${pct}%)`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowLyrics(true)}
                className="flex items-center gap-2 rounded-full border border-neon-purple/50 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-neon-purple/10"
              >
                <FileText className="h-4 w-4" /> Lyrics
              </button>
              {platforms.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  className="rounded-full border border-border px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-all hover:border-neon-cyan hover:text-neon-cyan"
                >
                  {p.name}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Lyrics modal */}
      {showLyrics && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Signal lyrics"
        >
          <button
            type="button"
            aria-label="Close lyrics"
            onClick={() => setShowLyrics(false)}
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
          />
          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-border bg-card/90 p-8 backdrop-blur-xl box-glow-cyan">
            <button
              type="button"
              onClick={() => setShowLyrics(false)}
              aria-label="Close"
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-neon-cyan/80">Lyrics</p>
            <h3 className="mt-2 text-2xl font-semibold">Signal</h3>
            <div className="mt-6 space-y-1.5 leading-relaxed text-foreground/90">
              {lyrics.map((line, i) =>
                line === "" ? <div key={i} className="h-3" /> : <p key={i}>{line}</p>,
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
