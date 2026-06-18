"use client"

import { Play } from "lucide-react"
import { Reveal } from "@/components/reveal"

const albums = [
  { title: "Neon Rain", year: "2025", tracks: "8 tracks", img: "/images/album-neon-rain.png" },
  { title: "Midnight Drive", year: "2024", tracks: "10 tracks", img: "/images/album-midnight.png" },
  { title: "Echoes", year: "2024", tracks: "6 tracks", img: "/images/album-echoes.png" },
  { title: "Horizon", year: "2023", tracks: "12 tracks", img: "/images/album-horizon.png" },
]

export function MusicLibrary() {
  return (
    <section id="music" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-neon-cyan/80">Music Library</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-6xl">Discography</h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
        {albums.map((album, i) => (
          <Reveal key={album.title} delay={i * 100}>
            <article className="group relative cursor-pointer overflow-hidden rounded-xl border border-border bg-card/40 transition-all duration-500 hover:-translate-y-2 hover:border-neon-cyan/60 hover:box-glow-cyan">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={album.img || "/placeholder.svg"}
                  alt={`Album cover for ${album.title}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-neon-cyan text-primary-foreground">
                    <Play className="h-5 w-5 translate-x-px fill-current" />
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-foreground">{album.title}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {album.year} • {album.tracks}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
