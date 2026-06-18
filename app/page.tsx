"use client"

import { useEffect, useRef, useState } from "react"
import { CinematicBackground } from "@/components/cinematic-background"
import { SiteNav } from "@/components/site-nav"
import { HeroSection } from "@/components/hero-section"
import { LatestRelease } from "@/components/latest-release"
import { MusicLibrary } from "@/components/music-library"
import { AboutSection } from "@/components/about-section"
import { VisualGallery } from "@/components/visual-gallery"
import { ContactSection } from "@/components/contact-section"

const TRACK_LENGTH = 214

export default function Page() {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  // simulated playback clock for the demo player
  useEffect(() => {
    if (playing) {
      timer.current = setInterval(() => {
        setProgress((p) => (p >= TRACK_LENGTH ? 0 : p + 1))
      }, 1000)
    }
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [playing])

  return (
    <>
      <CinematicBackground />
      <SiteNav />
      <main className="relative">
        <HeroSection onPlay={() => setPlaying((v) => !v)} playing={playing} />
        <LatestRelease
          playing={playing}
          progress={progress}
          onToggle={() => setPlaying((v) => !v)}
          onSeek={(s) => setProgress(s)}
        />
        <MusicLibrary />
        <AboutSection />
        <VisualGallery />
        <ContactSection />
      </main>
    </>
  )
}
