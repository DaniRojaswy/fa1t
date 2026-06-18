"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Full-viewport fixed cinematic backdrop:
 * - layered parallax city image driven by mouse + scroll
 * - canvas rain
 * - drifting fog/clouds
 * - floating dust particles
 * - ambient neon glow
 */
export function CinematicBackground() {
  const cityRef = useRef<HTMLDivElement>(null)
  const fogRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [dust, setDust] = useState<
    { left: number; size: number; duration: number; delay: number; color: string }[]
  >([])

  // generate floating dust particles once on the client
  useEffect(() => {
    const colors = ["var(--neon-cyan)", "var(--neon-purple)", "oklch(0.9 0.02 240)"]
    const particles = Array.from({ length: 36 }).map(() => ({
      left: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 18 + 14,
      delay: Math.random() * 18,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))
    setDust(particles)
  }, [])

  // mouse + scroll parallax
  useEffect(() => {
    let mx = 0
    let my = 0
    let raf = 0

    const onMove = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2
      my = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const loop = () => {
      const scroll = window.scrollY
      if (cityRef.current) {
        cityRef.current.style.transform = `scale(1.12) translate3d(${mx * -18}px, ${my * -12 + scroll * 0.06}px, 0)`
      }
      if (fogRef.current) {
        fogRef.current.style.transform = `translate3d(${mx * 24}px, ${my * 14}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener("mousemove", onMove)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  // rain on canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)
    let raf = 0

    const drops = Array.from({ length: 160 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: Math.random() * 18 + 8,
      speed: Math.random() * 6 + 6,
      opacity: Math.random() * 0.3 + 0.1,
    }))

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener("resize", resize)

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = "round"
      for (const d of drops) {
        ctx.beginPath()
        ctx.strokeStyle = `oklch(0.85 0.12 210 / ${d.opacity})`
        ctx.lineWidth = 1.1
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x - 1, d.y + d.len)
        ctx.stroke()
        d.y += d.speed
        d.x -= 1
        if (d.y > h) {
          d.y = -d.len
          d.x = Math.random() * w
        }
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-background" aria-hidden="true">
      {/* deep base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,oklch(0.22_0.08_270/0.7),transparent_60%)]" />

      {/* parallax city */}
      <div
        ref={cityRef}
        className="absolute inset-0 will-change-transform"
        style={{
          backgroundImage: "url(/images/city-night.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.55,
        }}
      />

      {/* color wash */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.1_0.04_265/0.4)_0%,oklch(0.1_0.04_265/0.2)_40%,oklch(0.08_0.03_265/0.95)_100%)]" />

      {/* drifting fog / clouds */}
      <div
        ref={fogRef}
        className="absolute inset-0 will-change-transform"
        style={{ filter: "blur(2px)" }}
      >
        <div
          className="absolute -left-1/4 top-[8%] h-[40vh] w-[150%] animate-[drift_26s_ease-in-out_infinite_alternate] rounded-full opacity-30"
          style={{ background: "radial-gradient(ellipse at center, var(--neon-cyan), transparent 70%)" }}
        />
        <div
          className="absolute -right-1/4 top-[30%] h-[50vh] w-[150%] animate-[drift_34s_ease-in-out_infinite_alternate-reverse] rounded-full opacity-25"
          style={{ background: "radial-gradient(ellipse at center, var(--neon-purple), transparent 70%)" }}
        />
      </div>

      {/* rain */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-70" />

      {/* floating dust particles */}
      <div className="absolute inset-0">
        {dust.map((p, i) => (
          <span
            key={i}
            className="absolute bottom-0 rounded-full"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              background: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
              animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(100%_100%_at_50%_50%,transparent_55%,oklch(0.05_0.02_265/0.9)_100%)]" />
    </div>
  )
}
