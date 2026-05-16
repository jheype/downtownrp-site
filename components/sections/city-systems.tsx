'use client'

import { useEffect, useRef, useState } from 'react'
import { useClipReveal, useGsapReveal, useScrubProgress } from '@/hooks/use-scroll-animations'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  TrendingUp,
  Briefcase,
  Skull,
  Shield,
  Heart,
  Car,
  type LucideIcon,
} from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

type SystemItem = {
  id: string
  name: string
  icon: LucideIcon
  description: string
  features: string[]
}

const systems: SystemItem[] = [
  {
    id: 'economia',
    name: 'Economia Dinâmica',
    icon: TrendingUp,
    description: 'Sistema econômico realista com inflação, mercado de ações e empresas player-owned.',
    features: ['Mercado de ações', 'Imóveis', 'Empresas', 'Criptomoedas'],
  },
  {
    id: 'trabalhos',
    name: 'Carreiras',
    icon: Briefcase,
    description: 'Mais de 50 profissões legais e ilegais com progressão e especialização.',
    features: ['Progressão', 'Certificações', 'Bônus VIP', 'Rankings'],
  },
  {
    id: 'criminal',
    name: 'Submundo',
    icon: Skull,
    description: 'Organizações criminosas, territórios disputados e operações coordenadas.',
    features: ['Facções', 'Territórios', 'Heists', 'Lavagem'],
  },
  {
    id: 'policia',
    name: 'Sistema Policial',
    icon: Shield,
    description: 'MDT avançado, investigações complexas e hierarquia realista.',
    features: ['MDT/CAD', 'Investigações', 'SWAT', 'Forensics'],
  },
  {
    id: 'medico',
    name: 'Sistema Médico',
    icon: Heart,
    description: 'Hospital completo com cirurgias, ambulâncias e emergências realistas.',
    features: ['Cirurgias', 'Farmácia', 'Ambulância', 'Psicologia'],
  },
  {
    id: 'mecanica',
    name: 'Veículos',
    icon: Car,
    description: 'Customização profunda, danos realistas e oficinas mecânicas.',
    features: ['Tuning', 'Danos', 'Importação', 'Leilões'],
  },
]

function getBarWidth(index: number) {
  return `${60 + ((index * 17) % 40)}%`
}

export function CitySystems() {
  const [activeSystem, setActiveSystem] = useState('economia')
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useGsapReveal<HTMLHeadingElement>({ y: 80, duration: 1.2 })
  const dashboardRef = useClipReveal<HTMLDivElement>('bottom')
  const progressRef = useScrubProgress<HTMLDivElement>()
  const contentAreaRef = useRef<HTMLDivElement>(null)

  const active = systems.find((system) => system.id === activeSystem) || systems[0]
  const ActiveIcon = active.icon

  useEffect(() => {
    if (!contentAreaRef.current) {
      return
    }

    gsap.fromTo(
      contentAreaRef.current,
      { opacity: 0, x: 30, filter: 'blur(6px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.5, ease: 'power3.out' }
    )
  }, [activeSystem])

  useEffect(() => {
    const section = sectionRef.current

    if (!section) {
      return
    }

    const cards = section.querySelectorAll('.system-feature-card')

    gsap.fromTo(
      cards,
      { opacity: 0, y: 20, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.08, ease: 'back.out(1.5)' }
    )
  }, [activeSystem])

  useEffect(() => {
    const section = sectionRef.current

    if (!section) {
      return
    }

    const bars = section.querySelectorAll<HTMLElement>('.system-progress-bar')

    bars.forEach((bar) => {
      const target = bar.dataset.width || '80%'

      gsap.fromTo(
        bar,
        { width: '0%' },
        { width: target, duration: 0.8, ease: 'power2.out', delay: 0.3 }
      )
    })
  }, [activeSystem])

  return (
    <section ref={sectionRef} id="sistemas" className="relative py-32 overflow-hidden bg-[#0A0A0F]">
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(232, 56, 88, 0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(232, 56, 88, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-primary/10 to-transparent" />

      <div
        ref={progressRef}
        className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent origin-left"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-xs uppercase tracking-widest text-primary border border-primary/30 bg-primary/5 mb-6">
            Sistemas da Cidade
          </span>

          <h2 ref={titleRef} className="font-[var(--font-bebas)] text-5xl md:text-7xl leading-[0.95]">
            <span className="text-muted-foreground">Uma cidade</span>
            <br />
            <span className="text-foreground">completamente</span>{' '}
            <span className="text-primary">viva</span>
          </h2>
        </div>

        <div ref={dashboardRef} className="relative">
          <div className="hud-corner hud-corner-tl" style={{ width: 30, height: 30 }} />
          <div className="hud-corner hud-corner-tr" style={{ width: 30, height: 30 }} />
          <div className="hud-corner hud-corner-bl" style={{ width: 30, height: 30 }} />
          <div className="hud-corner hud-corner-br" style={{ width: 30, height: 30 }} />

          <div className="glass-panel p-2 md:p-3">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border mb-4">
              <div className="flex items-center gap-4">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-primary/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>

                <span className="font-mono text-xs text-muted-foreground">
                  DOWNTOWN_SYSTEMS_DASHBOARD
                </span>
              </div>

              <div className="font-mono text-xs text-primary">v3.2.1</div>
            </div>

            <div className="grid lg:grid-cols-[280px,1fr] gap-4">
              <div className="space-y-2 p-4 bg-secondary/30 rounded-sm">
                {systems.map((system, i) => {
                  const isActive = activeSystem === system.id
                  const Icon = system.icon

                  return (
                    <button
                      key={system.id}
                      type="button"
                      onClick={() => setActiveSystem(system.id)}
                      className={`w-full text-left px-4 py-3 rounded-sm transition-all duration-300 flex items-center gap-3 group ${
                        isActive
                          ? 'bg-primary/20 border-l-2 border-primary text-foreground'
                          : 'hover:bg-secondary text-muted-foreground hover:text-foreground border-l-2 border-transparent'
                      }`}
                      style={{ transitionDelay: `${i * 30}ms` }}
                    >
                      <Icon
                        className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                          isActive
                            ? 'text-primary scale-125'
                            : 'text-muted-foreground group-hover:text-primary group-hover:scale-110'
                        }`}
                        strokeWidth={1.8}
                      />

                      <span className="font-medium">{system.name}</span>

                      {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
                    </button>
                  )
                })}
              </div>

              <div ref={contentAreaRef} className="p-6 md:p-8">
                <div className="flex items-center gap-4 mb-6">
                  <ActiveIcon className="h-10 w-10 shrink-0 text-primary" strokeWidth={1.6} />

                  <div>
                    <h3 className="font-[var(--font-bebas)] text-3xl md:text-4xl text-foreground">
                      {active.name}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                      SYSTEM_ACTIVE
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {active.description}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {active.features.map((feature, index) => (
                    <div key={`${active.id}-${feature}`} className="system-feature-card relative group cursor-pointer">
                      <div className="p-4 bg-secondary/50 border border-border rounded-sm transition-all duration-300 group-hover:border-primary/50 group-hover:bg-primary/5 group-hover:-translate-y-1 group-hover:shadow-[0_4px_20px_rgba(232,56,88,0.15)]">
                        <div className="font-mono text-xs text-primary mb-1">0{index + 1}</div>
                        <div className="text-foreground font-medium">{feature}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-[#0F0F16] rounded-sm border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-muted-foreground">SYSTEM_STATUS</span>
                    <span className="font-mono text-xs text-green-400">100% OPERATIONAL</span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {Array.from({ length: 16 }, (_, i) => (
                      <div key={`${active.id}-bar-${i}`} className="h-2 bg-primary/20 rounded-full overflow-hidden">
                        <div
                          className="system-progress-bar h-full bg-primary rounded-full"
                          data-width={getBarWidth(i)}
                        />
                      </div>
                    ))}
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