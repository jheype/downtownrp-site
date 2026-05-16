'use client'

import { useEffect, useRef } from 'react'
import { useCountUp, useGsapReveal, useMagnetic } from '@/hooks/use-scroll-animations'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const particles = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  x: -10 + ((i * 17) % 20),
  y: 20 + ((i * 19) % 30),
  opacity: 0.1 + (((i * 7) % 30) / 100),
  duration: 2 + ((i * 11) % 20) / 10,
}))

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

export function DiscordCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useGsapReveal<HTMLHeadingElement>({ y: 80, duration: 1.2 })
  const contentRef = useGsapReveal<HTMLDivElement>({ y: 50, delay: 0.2, duration: 1 })
  const iconRef = useGsapReveal<HTMLDivElement>({ scale: 0, duration: 0.8, ease: 'back.out(2)' })
  const magneticBtn = useMagnetic<HTMLAnchorElement>(0.12)
  const membersRef = useCountUp(12847, 2.5)
  const particlesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!particlesRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.discord-particle').forEach((el, i) => {
        const particle = particles[i]

        gsap.to(el, {
          y: `+=${particle.y}`,
          x: `+=${particle.x}`,
          opacity: particle.opacity,
          duration: particle.duration,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.2,
        })
      })
    }, particlesRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const section = sectionRef.current

    if (!section) {
      return
    }

    const stats = section.querySelectorAll('.discord-stat')

    gsap.set(stats, { opacity: 0, y: 20, scale: 0.9 })

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      once: true,
      onEnter: () => {
        gsap.to(stats, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'back.out(1.5)',
        })
      },
    })

    return () => st.kill()
  }, [])

  return (
    <section ref={sectionRef} id="discord" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F16] via-[#15151F] to-[#0F0F16]" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />

        <div ref={particlesRef} className="absolute inset-0 overflow-hidden">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="discord-particle absolute w-1 h-1 bg-[#5865F2]/30 rounded-full"
              style={{ left: particle.left, top: particle.top }}
            />
          ))}
        </div>
      </div>

      <div className="absolute top-0 left-0 right-0 h-px neon-line" />
      <div className="absolute bottom-0 left-0 right-0 h-px neon-line opacity-50" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div ref={iconRef} className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#5865F2]/20 border border-[#5865F2]/30 hover:scale-110 hover:border-[#5865F2]/60 transition-all duration-500">
            <DiscordIcon className="w-10 h-10 text-[#5865F2]" />
          </div>
        </div>

        <h2 ref={titleRef} className="font-[var(--font-bebas)] text-5xl md:text-7xl leading-[0.95] mb-6">
          <span className="text-foreground">Junte-se à</span>
          <br />
          <span className="text-primary">comunidade</span>
        </h2>

        <div ref={contentRef}>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
            Entre no nosso Discord para ficar por dentro de todas as novidades,
            participar de eventos exclusivos e conhecer outros jogadores.
          </p>

          <div className="flex justify-center gap-8 mb-10">
            <div className="discord-stat text-center">
              <div className="font-[var(--font-bebas)] text-4xl text-foreground">
                <span ref={membersRef}>0</span>
              </div>
              <div className="text-sm text-muted-foreground">membros</div>
            </div>

            <div className="w-px bg-border" />

            <div className="discord-stat text-center">
              <div className="font-[var(--font-bebas)] text-4xl text-green-400">847</div>
              <div className="text-sm text-muted-foreground">online agora</div>
            </div>
          </div>

          <a
            ref={magneticBtn}
            href="https://discord.gg/downtownrp"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-[#5865F2] text-white font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(88,101,242,0.4)]"
          >
            <DiscordIcon className="w-6 h-6 relative z-10" />
            <span className="relative z-10">Entrar no Discord</span>

            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700 rotate-12" />
            </div>

            <div className="hud-corner hud-corner-tl" style={{ borderColor: 'white' }} />
            <div className="hud-corner hud-corner-tr" style={{ borderColor: 'white' }} />
            <div className="hud-corner hud-corner-bl" style={{ borderColor: 'white' }} />
            <div className="hud-corner hud-corner-br" style={{ borderColor: 'white' }} />
          </a>

          <div className="mt-8 flex justify-center gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:underline underline-offset-4">
              Regras do Servidor
            </a>

            <span className="text-border">|</span>

            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:underline underline-offset-4">
              Como Começar
            </a>

            <span className="text-border">|</span>

            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:underline underline-offset-4">
              FAQ
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}