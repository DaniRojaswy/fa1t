"use client"

import { Reveal } from "@/components/reveal"

const visuals = [
  { src: "/images/gallery-rooftop.png", caption: "Rooftop // concept", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/album-neon-rain.png", caption: "Neon Rain // cover", span: "" },
  { src: "/images/album-echoes.png", caption: "Echoes // cover", span: "" },
  { src: "/images/city-night.png", caption: "Night City // key art", span: "md:col-span-2" },
  { src: "/images/album-horizon.png", caption: "Horizon // cover", span: "" },
  { src: "/images/album-midnight.png", caption: "Midnight Drive // cover", span: "" },
]

export function VisualGallery() {
  return (
    <section id="gallery" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-neon-cyan/80">Visual Gallery</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-6xl">Concept Visuals</h2>
      </Reveal>

      <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
        {visuals.map((v, i) => (
          <Reveal key={v.src + i} delay={i * 80} className={v.span}>
            <figure className="group relative h-full w-full overflow-hidden rounded-xl border border-border">
              <img
                src={v.src || "/placeholder.svg"}
                alt={v.caption}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-90" />
              <figcaption className="absolute bottom-3 left-4 translate-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-foreground/90 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {v.caption}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
