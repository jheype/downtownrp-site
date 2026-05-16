'use client'

import { useRef, useEffect } from 'react'
import {
  useGsapReveal,
  useStaggerReveal,
  useCountUp,
  useClipReveal,
  useScrubProgress,
} from '@/hooks/use-scroll-animations'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function IdentitySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useGsapReveal<HTMLHeadingElement>({ y: 80, duration: 1.2, ease: 'power4.out' })
  const textRef = useGsapReveal<HTMLDivElement>({ y: 50, delay: 0.3, duration: 1 })
  const statsRef = useStaggerReveal('.stats-container', '.stat-item')
  const badgeRef = useGsapReveal<HTMLSpanElement>({ y: -20, scale: 0.8, delay: 0, duration: 0.6, ease: 'back.out(2)' })
  const panelRef = useClipReveal<HTMLDivElement>('right')
  const progressRef = useScrubProgress<HTMLDivElement>()

  // Parallax 
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.identity-deco').forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -60 : 60,
          opacity: 0.1 + i * 0.1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="sobre" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-primary/5 to-transparent" />
        <div className="identity-deco absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="identity-deco absolute top-20 right-20 w-64 h-64 bg-primary/3 rounded-full blur-2xl" />
      </div>
      <div className="absolute top-1/4 left-0 w-32 h-px neon-line opacity-50" />
      <div className="absolute bottom-1/3 right-0 w-48 h-px neon-line opacity-30" />

      <div
        ref={progressRef}
        className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary via-primary/80 to-transparent origin-left"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Texto */}
          <div>
            <div className="mb-4">
              <span
                ref={badgeRef}
                className="inline-block px-4 py-1 text-xs uppercase tracking-widest text-primary border border-primary/30 bg-primary/5"
              >
                Desde 2021
              </span>
            </div>

            <h2
              ref={titleRef}
              className="font-[var(--font-bebas)] text-5xl md:text-7xl leading-[0.95] mb-8"
            >
              <span className="text-muted-foreground">Mais que um</span><br />
              <span className="text-foreground">servidor.</span><br />
              <span className="text-primary">Uma cidade.</span>
            </h2>

            <div ref={textRef} className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                DowntownRP não é apenas um servidor de GTA RP. É um ecossistema
                completo onde milhares de histórias se cruzam todas as noites nas
                ruas de uma metrópole viva.
              </p>
              <p>
                Com launcher próprio e sistema anticheat exclusivo, garantimos
                a melhor experiência desde a conexão até o roleplay.
              </p>
              <p>
                De operações policiais cinematográficas a impérios criminosos
                construídos do zero, cada jogador escreve seu próprio capítulo
                nesta cidade que nunca dorme.
              </p>
            </div>
          </div>

          {/* Painel de stats */}
          <div ref={statsRef} className="stats-container">
            <div ref={panelRef} className="relative" style={{ perspective: '1000px' }}>
              <div className="hud-corner hud-corner-tl" />
              <div className="hud-corner hud-corner-tr" />
              <div className="hud-corner hud-corner-bl" />
              <div className="hud-corner hud-corner-br" />

              <div className="glass-panel p-8 md:p-10">
                {/* Header */}
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
                  <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
                  </div>
                  <span className="font-mono text-sm text-muted-foreground uppercase tracking-wider">
                    Server Statistics
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <AnimatedStat value={50000} suffix="+" label="Jogadores Registrados" sublabel="e crescendo" />
                  <AnimatedStat value={300} label="Slots Simultâneos" sublabel="sem fila" />
                  <AnimatedStat value={200} suffix="+" label="Veículos Exclusivos" sublabel="customizados" />
                  <AnimatedStat value={99} suffix=".9%" label="Uptime Garantido" sublabel="24/7" />
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-mono">DOWNTOWN_SYS_v3.2.1</span>
                    <span className="text-primary">OPERATIONAL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AnimatedStat({
  value,
  suffix = '',
  label,
  sublabel,
}: {
  value: number
  suffix?: string
  label: string
  sublabel: string
}) {
  const countRef = useCountUp(value, 2.5)

  return (
    <div className="stat-item">
      <div className="font-[var(--font-bebas)] text-4xl md:text-5xl text-foreground mb-1">
        <span ref={countRef}>0</span>{suffix}
      </div>
      <div className="text-sm text-foreground font-medium">{label}</div>
      <div className="text-xs text-muted-foreground">{sublabel}</div>
    </div>
  )
}