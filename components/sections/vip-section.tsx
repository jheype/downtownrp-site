'use client'

import { useRef, useEffect } from 'react'
import { useGsapReveal, useMagnetic } from '@/hooks/use-scroll-animations'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const vipTiers = [
  {
    name: 'Bronze',
    price: 'R$ 19,90',
    period: '/mês',
    color: '#CD7F32',
    features: ['Prioridade na fila', 'Tag exclusiva no Discord', '5% bônus em salários', 'Acesso ao chat VIP'],
    popular: false,
  },
  {
    name: 'Prata',
    price: 'R$ 39,90',
    period: '/mês',
    color: '#C0C0C0',
    features: ['Tudo do Bronze', '10% bônus em salários', '2 veículos VIP exclusivos', 'Apartamento grátis', 'Suporte prioritário'],
    popular: false,
  },
  {
    name: 'Ouro',
    price: 'R$ 69,90',
    period: '/mês',
    color: '#FFD700',
    features: ['Tudo do Prata', '20% bônus em salários', '5 veículos VIP exclusivos', 'Casa de luxo grátis', 'Acesso antecipado', 'Canal exclusivo Discord'],
    popular: true,
  },
  {
    name: 'Diamante',
    price: 'R$ 119,90',
    period: '/mês',
    color: '#B9F2FF',
    features: ['Tudo do Ouro', '30% bônus em salários', 'Todos os veículos VIP', 'Mansão exclusiva', 'Beta tester', 'Reuniões com staff', 'Nome nos créditos'],
    popular: false,
  },
]

export function VipSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useGsapReveal<HTMLHeadingElement>({ y: 80, duration: 1.2 })
  const subtitleRef = useGsapReveal<HTMLParagraphElement>({ y: 50, delay: 0.15, duration: 1 })
  const cardsContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = cardsContainerRef.current
    if (!container) return

    const cards = container.querySelectorAll('.vip-card')
    gsap.set(cards, { opacity: 0, rotateY: -15, y: 60, scale: 0.9 })

    const st = ScrollTrigger.create({
      trigger: container,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1, rotateY: 0, y: 0, scale: 1,
          duration: 0.8, stagger: 0.12, ease: 'power3.out',
        })
      },
    })

    return () => st.kill()
  }, [])

  return (
    <section ref={sectionRef} id="vip" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </div>
      <div className="absolute top-20 left-10 w-32 h-px neon-line opacity-40" />
      <div className="absolute bottom-20 right-10 w-48 h-px neon-line opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-xs uppercase tracking-widest text-primary border border-primary/30 bg-primary/5 mb-6">
            VIP Store
          </span>
          <h2
            ref={titleRef}
            className="font-[var(--font-bebas)] text-5xl md:text-7xl leading-[0.95] mb-6"
          >
            <span className="text-foreground">Eleve sua</span>{' '}
            <span className="text-primary">experiência</span>
          </h2>
          <p ref={subtitleRef} className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Desbloqueie benefícios exclusivos e apoie o desenvolvimento contínuo do servidor.
          </p>
        </div>

        <div ref={cardsContainerRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" style={{ perspective: '1200px' }}>
          {vipTiers.map((tier, index) => (
            <VipCard key={tier.name} tier={tier} index={index} />
          ))}
        </div>

        <StorePreview />
      </div>
    </section>
  )
}

type VipTier = typeof vipTiers[0]

function VipCard({ tier, index }: { tier: VipTier; index: number }) {
  const magneticRef = useMagnetic<HTMLDivElement>(0.08)

  return (
    <div
      ref={magneticRef}
      className={`vip-card relative group ${tier.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {tier.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider z-10">
          Mais Popular
        </div>
      )}

      <div
        className={`h-full glass-panel p-6 transition-all duration-300 hover:scale-[1.03] ${
          tier.popular ? 'border-primary/50 neon-box-glow' : 'hover:border-primary/30'
        }`}
      >
        <div className="hud-corner hud-corner-tl" style={{ borderColor: tier.color }} />
        <div className="hud-corner hud-corner-tr" style={{ borderColor: tier.color }} />
        <div className="hud-corner hud-corner-bl" style={{ borderColor: tier.color }} />
        <div className="hud-corner hud-corner-br" style={{ borderColor: tier.color }} />

        <div className="absolute inset-0 overflow-hidden rounded-sm pointer-events-none">
          <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 rotate-12" />
        </div>

        <div className="text-center mb-6">
          <div
            className="inline-block w-12 h-12 rounded-full mb-4 opacity-80 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-100"
            style={{
              background: `linear-gradient(135deg, ${tier.color}, ${tier.color}88)`,
              boxShadow: `0 0 20px ${tier.color}40`,
            }}
          />
          <h3 className="font-[var(--font-bebas)] text-2xl" style={{ color: tier.color }}>
            {tier.name}
          </h3>
        </div>

        {/* Price */}
        <div className="text-center mb-6">
          <span className="font-[var(--font-bebas)] text-4xl text-foreground">{tier.price}</span>
          <span className="text-muted-foreground text-sm">{tier.period}</span>
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8">
          {tier.features.map((feature, i) => (
            <li key={feature} className="flex items-start gap-2 text-sm group/item" style={{ transitionDelay: `${i * 50}ms` }}>
              <span className="text-primary mt-0.5 transition-transform duration-300 group-hover/item:scale-125">✓</span>
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          className={`w-full py-3 font-semibold text-sm uppercase tracking-wider transition-all duration-300 relative overflow-hidden group/btn ${
            tier.popular
              ? 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(232,56,88,0.3)]'
              : 'border border-border text-foreground hover:border-primary hover:text-primary'
          }`}
        >
          <span className="relative z-10">Assinar Agora</span>
          {!tier.popular && (
            <div className="absolute bottom-0 left-0 w-full h-0 bg-primary/10 transition-all duration-300 group-hover/btn:h-full" />
          )}
        </button>
      </div>
    </div>
  )
}

function StorePreview() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const items = container.querySelectorAll('.store-item')
    gsap.set(items, { opacity: 0, y: 40, scale: 0.9 })
    const st = ScrollTrigger.create({
      trigger: container, start: 'top 80%', once: true,
      onEnter: () => {
        gsap.to(items, { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' })
      },
    })
    return () => st.kill()
  }, [])

  const items = ['Lamborghini Urus', 'McLaren 720S', 'Rolex Daytona', 'Outfit Executive']

  return (
    <div className="mt-20">
      <div className="text-center mb-10">
        <h3 className="font-[var(--font-bebas)] text-3xl text-foreground mb-2">Loja de Itens</h3>
        <p className="text-muted-foreground">Veículos, roupas e itens exclusivos disponíveis na loja</p>
      </div>

      <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((item) => (
          <div
            key={item}
            className="store-item group relative aspect-square bg-secondary/50 rounded-sm overflow-hidden border border-border hover:border-primary/50 transition-all duration-500 cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full opacity-10 group-hover:opacity-20 group-hover:scale-125 transition-all duration-500" style={{ background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)' }} />
            </div>
            <div className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="hud-corner hud-corner-tl" style={{ width: 15, height: 15 }} />
              <div className="hud-corner hud-corner-tr" style={{ width: 15, height: 15 }} />
              <div className="hud-corner hud-corner-bl" style={{ width: 15, height: 15 }} />
              <div className="hud-corner hud-corner-br" style={{ width: 15, height: 15 }} />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <div className="font-medium text-foreground text-sm">{item}</div>
              <div className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                Ver na loja →
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}