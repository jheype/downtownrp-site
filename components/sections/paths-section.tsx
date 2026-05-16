'use client'

import { useState, useRef, useEffect } from 'react'
import { useGsapReveal } from '@/hooks/use-scroll-animations'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const paths = [
  {
    id: 'civil',
    name: 'Cidadão',
    tagline: 'Construa seu legado',
    description: 'Comece do zero e construa sua vida na cidade. Trabalhe, compre sua casa, abra seu negócio.',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/30',
    textColor: 'text-blue-400',
    glowColor: 'rgba(59, 130, 246, 0.3)',
    careers: ['Empresário', 'Mecânico', 'Advogado', 'Médico', 'Jornalista', 'Piloto'],
    highlights: ['Sistema de empresas player-owned', 'Mercado imobiliário completo', 'Casamento e família', 'Economia dinâmica'],
  },
  {
    id: 'policia',
    name: 'Força da Lei',
    tagline: 'Proteja e sirva',
    description: 'Entre para as forças de segurança e mantenha a ordem na cidade. De patrulheiro a Delegado.',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    borderColor: 'border-emerald-500/30',
    textColor: 'text-emerald-400',
    glowColor: 'rgba(16, 185, 129, 0.3)',
    careers: ['Polícia Militar', 'DIP', 'GOE', 'GRAER', 'GTM'],
    highlights: ['Sistema MDT avançado', 'Investigações complexas', 'Equipamentos táticos', 'Hierarquia realista'],
  },
  {
    id: 'crime',
    name: 'Submundo',
    tagline: 'Domine as sombras',
    description: 'Escolha o caminho das sombras. Construa seu império criminal ou trabalhe solo nas ruas.',
    gradient: 'from-red-500/20 to-orange-500/20',
    borderColor: 'border-red-500/30',
    textColor: 'text-red-400',
    glowColor: 'rgba(239, 68, 68, 0.3)',
    careers: ['Traficante', 'Assaltante', 'Hacker', 'Contrabandista', 'Chefe de Facção'],
    highlights: ['Sistema de facções', 'Guerras de território', 'Grandes assaltos', 'Lavagem de dinheiro'],
  },
]

export function PathsSection() {
  const [activePath, setActivePath] = useState('civil')
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useGsapReveal<HTMLHeadingElement>({ y: 80, duration: 1.2 })
  const contentRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const bgGlowRef = useRef<HTMLDivElement>(null)

  const active = paths.find((p) => p.id === activePath) || paths[0]

  useEffect(() => {
    if (!bgGlowRef.current) return
    gsap.to(bgGlowRef.current, {
      boxShadow: `inset 0 0 200px ${active.glowColor}`,
      duration: 0.8, ease: 'power2.out',
    })
  }, [active.glowColor])

  useEffect(() => {
    if (!contentRef.current) return
    const children = contentRef.current.children
    gsap.fromTo(children,
      { opacity: 0, y: 20, filter: 'blur(4px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5, stagger: 0.08, ease: 'power3.out' }
    )
  }, [activePath])


  useEffect(() => {
    if (!visualRef.current) return
    gsap.fromTo(visualRef.current,
      { opacity: 0, scale: 0.95, rotateY: 10 },
      { opacity: 1, scale: 1, rotateY: 0, duration: 0.7, ease: 'power3.out' }
    )
  }, [activePath])

  useEffect(() => {
    const tags = document.querySelectorAll('.career-tag')
    gsap.fromTo(tags,
      { opacity: 0, scale: 0.8, y: 10 },
      { opacity: 1, scale: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'back.out(1.5)', delay: 0.2 }
    )
  }, [activePath])

  useEffect(() => {
    const btns = document.querySelectorAll('.path-selector-btn')
    gsap.set(btns, { opacity: 0, y: 20 })
    const st = ScrollTrigger.create({
      trigger: sectionRef.current, start: 'top 70%', once: true,
      onEnter: () => {
        gsap.to(btns, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.5)' })
      },
    })
    return () => st.kill()
  }, [])

  return (
    <section ref={sectionRef} id="caminhos" className="relative py-32 overflow-hidden bg-[#0A0A0F]">
      <div className="absolute inset-0">
        <div ref={bgGlowRef} className="absolute inset-0 transition-all duration-700" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-xs uppercase tracking-widest text-primary border border-primary/30 bg-primary/5 mb-6">
            Escolha seu Destino
          </span>
          <h2
            ref={titleRef}
            className="font-[var(--font-bebas)] text-5xl md:text-7xl leading-[0.95]"
          >
            <span className="text-muted-foreground">Três caminhos.</span><br />
            <span className="text-foreground">Infinitas</span>{' '}
            <span className="text-primary">possibilidades.</span>
          </h2>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          {paths.map((path) => (
            <button
              key={path.id}
              onClick={() => setActivePath(path.id)}
              className={`path-selector-btn px-6 py-3 font-semibold transition-all duration-300 relative overflow-hidden ${
                activePath === path.id
                  ? `bg-secondary ${path.borderColor} border ${path.textColor} shadow-lg`
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {activePath === path.id && (
                <div
                  className="absolute inset-0 opacity-20"
                  style={{ background: `radial-gradient(circle at center, ${path.glowColor}, transparent)` }}
                />
              )}
              <span className="relative z-10">{path.name}</span>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Info */}
          <div ref={contentRef} className="order-2 lg:order-1">
            <div className={`inline-block px-3 py-1 text-xs uppercase tracking-widest ${active.textColor} ${active.borderColor} border bg-secondary/50 mb-4`}>
              {active.tagline}
            </div>
            <h3 className="font-[var(--font-bebas)] text-4xl md:text-5xl text-foreground mb-6">
              Caminho do {active.name}
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">{active.description}</p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {active.highlights.map((highlight) => (
                <div key={highlight} className="flex items-center gap-2 group">
                  <span className={`${active.textColor} transition-transform duration-300 group-hover:scale-125`}>◈</span>
                  <span className="text-sm text-foreground">{highlight}</span>
                </div>
              ))}
            </div>

            {/* Carreiras */}
            <div>
              <div className="text-sm text-muted-foreground mb-3 uppercase tracking-wider">Carreiras disponíveis</div>
              <div className="flex flex-wrap gap-2">
                {active.careers.map((career) => (
                  <span
                    key={career}
                    className={`career-tag px-3 py-1.5 text-sm ${active.borderColor} border bg-secondary/30 text-foreground hover:bg-secondary/60 transition-all duration-300 cursor-default`}
                  >
                    {career}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div ref={visualRef} className="order-1 lg:order-2" style={{ perspective: '800px', transformStyle: 'preserve-3d' }}>
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
              <div className="absolute inset-0 z-10 pointer-events-none">
                <div className="hud-corner hud-corner-tl" style={{ width: 40, height: 40 }} />
                <div className="hud-corner hud-corner-tr" style={{ width: 40, height: 40 }} />
                <div className="hud-corner hud-corner-bl" style={{ width: 40, height: 40 }} />
                <div className="hud-corner hud-corner-br" style={{ width: 40, height: 40 }} />
              </div>

              <div className={`absolute inset-0 bg-gradient-to-br ${active.gradient} transition-all duration-700`} />

              <div className="absolute inset-0 opacity-20">
                <div className="h-full w-full" style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                  backgroundSize: '40px 40px',
                }} />
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full blur-3xl opacity-40 transition-all duration-700" style={{ background: active.glowColor }} />
              </div>

              <div className="absolute inset-0 overflow-hidden">
                <div
                  className="absolute left-0 right-0 h-px opacity-30"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${active.glowColor}, transparent)`,
                    animation: 'scanLine 3s ease-in-out infinite',
                  }}
                />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/80 to-transparent">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-xs text-muted-foreground">PATH_SELECT: {active.id.toUpperCase()}</div>
                  <div className={`font-mono text-xs ${active.textColor}`}>AVAILABLE</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}