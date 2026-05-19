'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useMagnetic } from '@/hooks/use-scroll-animations'
import gsap from 'gsap'

type HudVariant = 'status' | 'anticheat' | 'launcher' | 'ping'

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const sectionRef = useRef<HTMLElement>(null)
  const titleLine1Ref = useRef<HTMLSpanElement>(null)
  const titleLine2Ref = useRef<HTMLSpanElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const scanLineRef = useRef<HTMLDivElement>(null)
  const magneticCta = useMagnetic<HTMLAnchorElement>(0.15)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      if (gridRef.current) {
        gsap.set(gridRef.current, { opacity: 0 })
        tl.to(gridRef.current, { opacity: 0.05, duration: 1.5, ease: 'power2.out' }, 0)
      }

      if (scanLineRef.current) {
        tl.fromTo(
          scanLineRef.current,
          { top: '-10%' },
          { top: '110%', duration: 1.5, ease: 'power2.inOut' },
          0
        )
      }

      if (statusRef.current) {
        gsap.set(statusRef.current, { opacity: 0, y: -30, scale: 0.9 })
        tl.to(statusRef.current, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }, 0.4)
      }

      if (titleLine1Ref.current) {
        gsap.set(titleLine1Ref.current, {
          clipPath: 'inset(-40px -80px -40px 100%)',
          opacity: 0,
          x: -40,
        })

        tl.to(
          titleLine1Ref.current,
          {
            clipPath: 'inset(-40px -80px -40px 0px)',
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.inOut',
            onComplete: () => {
              if (titleLine1Ref.current) {
                gsap.set(titleLine1Ref.current, { clipPath: 'none' })
              }
            },
          },
          0.5
        )
      }

      if (titleLine2Ref.current) {
        gsap.set(titleLine2Ref.current, {
          clipPath: 'inset(-60px -100px -100px 100%)',
          opacity: 0,
          x: 40,
        })

        tl.to(
          titleLine2Ref.current,
          {
            clipPath: 'inset(-60px -100px -100px 0px)',
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.inOut',
            onComplete: () => {
              if (titleLine2Ref.current) {
                gsap.set(titleLine2Ref.current, { clipPath: 'none' })
              }
            },
          },
          0.7
        )
      }

      if (subtitleRef.current) {
        gsap.set(subtitleRef.current, { opacity: 0, y: 30, filter: 'blur(10px)' })
        tl.to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.9,
            ease: 'power3.out',
          },
          1.2
        )
      }

      if (ctaRef.current) {
        const buttons = ctaRef.current.children

        gsap.set(buttons, { opacity: 0, y: 20, scale: 0.95 })
        tl.to(
          buttons,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'back.out(1.5)',
          },
          1.4
        )
      }

      gsap.utils.toArray<HTMLElement>('.hud-float').forEach((el, i) => {
        const targetOpacity = [0.4, 0.5, 0.6, 0.5][i] || 0.5

        gsap.set(el, { opacity: 0, scale: 0.8 })

        tl.to(
          el,
          {
            opacity: targetOpacity,
            scale: 1,
            duration: 0.6,
            ease: 'power2.out',
          },
          1 + i * 0.15
        )

        gsap.to(el, {
          y: `+=${8 + i * 4}`,
          x: `+=${3 + i * 2}`,
          duration: 2.5 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.3,
        })
      })

      gsap.utils.toArray<HTMLElement>('.hero-neon-line').forEach((el, i) => {
        gsap.set(el, { scaleY: 0, transformOrigin: 'top center' })

        tl.to(el, { scaleY: 1, duration: 0.8, ease: 'power2.out' }, 0.8 + i * 0.2)

        gsap.to(el, {
          opacity: 0.15,
          duration: 1.5 + i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.4,
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section ref={sectionRef} className="relative h-screen min-h-[700px] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F16] via-[#15151F] to-[#0F0F16]" />

        <div
          className="absolute inset-0 opacity-30 transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`,
            background: 'linear-gradient(to top, rgba(232, 56, 88, 0.1) 0%, transparent 60%)',
          }}
        />

        <div
          className="absolute bottom-0 left-0 right-0 h-1/2 opacity-40 transition-transform duration-500 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 0.8}px, ${mousePosition.y * 0.3}px)`,
            background: `
              radial-gradient(ellipse at 20% 100%, rgba(232, 56, 88, 0.3) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 100%, rgba(232, 56, 88, 0.2) 0%, transparent 40%),
              radial-gradient(ellipse at 50% 100%, rgba(232, 56, 88, 0.15) 0%, transparent 60%)
            `,
          }}
        />

        <div ref={gridRef} className="absolute inset-0">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(232, 56, 88, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(232, 56, 88, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '100px 100px',
            }}
          />
        </div>

        <div
          ref={scanLineRef}
          className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent pointer-events-none z-10"
          style={{ top: '-10%' }}
        />
      </div>

      <div className="absolute top-20 left-10 hud-float">
        <HudFragment variant="status" />
      </div>

      <div className="absolute top-40 right-16 hud-float">
        <HudFragment variant="anticheat" />
      </div>

      <div className="absolute bottom-40 left-20 hud-float">
        <HudFragment variant="launcher" />
      </div>

      <div className="absolute bottom-32 right-24 hud-float">
        <HudFragment variant="ping" />
      </div>

      <div className="hero-neon-line absolute top-0 left-1/4 w-px h-40 bg-gradient-to-b from-transparent via-primary/50 to-transparent opacity-50" />
      <div className="hero-neon-line absolute top-20 right-1/3 w-px h-32 bg-gradient-to-b from-transparent via-primary/30 to-transparent opacity-30" />
      <div className="hero-neon-line absolute top-10 left-[60%] w-px h-24 bg-gradient-to-b from-transparent via-primary/20 to-transparent opacity-20" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        <div ref={statusRef} className="mb-8">
          <ServerStatusWidget />
        </div>

        <h1 className="font-[var(--font-bebas)] text-[clamp(4rem,15vw,12rem)] leading-none tracking-tight text-foreground mb-6 overflow-visible">
          <span
            ref={titleLine1Ref}
            className="block will-change-transform overflow-visible px-6 -mx-6 pt-4 -mt-4 pb-2"
          >
            DOWNTOWN
          </span>

          <span
            ref={titleLine2Ref}
            className="block text-primary neon-glow will-change-transform overflow-visible px-10 -mx-10 pt-8 -mt-8 pb-10"
          >
            RP
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="max-w-xl text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed will-change-[filter]"
        >
          Entre na cidade que nunca dorme. Onde cada escolha define seu destino
          e cada rua conta uma história.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
          <a
            ref={magneticCta}
            href="#jogar"
            className="group relative px-8 py-4 bg-primary text-primary-foreground font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">ENTRAR NA CIDADE</span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-[#c92a47] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="hud-corner hud-corner-tl" />
            <div className="hud-corner hud-corner-tr" />
            <div className="hud-corner hud-corner-bl" />
            <div className="hud-corner hud-corner-br" />
          </a>

          <a
            href="#sobre"
            className="group px-8 py-4 border border-border text-foreground font-semibold text-lg transition-all duration-300 hover:border-primary hover:text-primary relative overflow-hidden"
          >
            <span className="relative z-10">CONHECER O SERVIDOR</span>
            <div className="absolute bottom-0 left-0 w-full h-0 bg-primary/10 transition-all duration-300 group-hover:h-full" />
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
          <div className="relative w-5 h-8 border border-muted-foreground/40 rounded-full">
            <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1 h-1.5 bg-primary rounded-full animate-[scrollDot_1.5s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>
    </section>
  )
}

function ServerStatusWidget() {
  const [players, setPlayers] = useState(0)

  useEffect(() => {
    const targetPlayers = 247
    const duration = 2000
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)

      setPlayers(Math.floor(eased * targetPlayers))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    const timer = window.setTimeout(animate, 800)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="glass-panel px-6 py-3 flex items-center gap-6">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
        </span>
        <span className="text-sm text-muted-foreground uppercase tracking-wider">Online</span>
      </div>

      <div className="w-px h-4 bg-border" />

      <div className="flex items-center gap-2">
        <span className="font-mono text-primary font-bold">{players}</span>
        <span className="text-sm text-muted-foreground">/300 jogadores</span>
      </div>
    </div>
  )
}

function HudFragment({ variant }: { variant: HudVariant }) {
  const content: Record<HudVariant, ReactNode> = {
    status: (
      <div className="glass-panel px-4 py-2 font-mono text-xs">
        <div className="text-primary">SYS_STATUS</div>
        <div className="text-muted-foreground">ACTIVE</div>
      </div>
    ),
    anticheat: (
      <div className="glass-panel px-4 py-2 font-mono text-xs">
        <div className="text-muted-foreground">ANTICHEAT</div>
        <div className="text-green-400 flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
          </span>
          SHIELD ATIVO
        </div>
      </div>
    ),
    launcher: (
      <div className="glass-panel px-4 py-2 font-mono text-xs">
        <div className="text-muted-foreground">LAUNCHER</div>
        <div className="text-primary">v4.2.1 READY</div>
      </div>
    ),
    ping: (
      <div className="glass-panel px-4 py-2 font-mono text-xs">
        <div className="text-muted-foreground">PING</div>
        <div className="text-green-400">32ms</div>
      </div>
    ),
  }

  return <>{content[variant]}</>
}