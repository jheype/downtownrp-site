'use client'

import { useRef, useEffect, useState } from 'react'
import {
  useGsapReveal,
  useClipReveal,
  useCountUp,
} from '@/hooks/use-scroll-animations'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const TERMINAL_LINES = [
  '> Iniciando DowntownRP Launcher v4.2.1...',
  '> Verificando integridade dos arquivos...',
  '> Conectando ao servidor principal...',
  '> AntiCheat Shield ativo [OK]',
  '> Módulos carregados: 47/47',
  '> Verificação de memória: LIMPA',
  '> Injeção detectada: NENHUMA',
  '> Status: PRONTO PARA JOGAR',
]

export function LauncherSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useGsapReveal<HTMLHeadingElement>({ y: 80, duration: 1.2 })
  const badgeRef = useGsapReveal<HTMLSpanElement>({ y: -20, scale: 0.8, delay: 0, duration: 0.6, ease: 'back.out(2)' })
  const launcherPanelRef = useClipReveal<HTMLDivElement>('left')
  const anticheatPanelRef = useClipReveal<HTMLDivElement>('right')
  const terminalRef = useRef<HTMLDivElement>(null)
  const shieldRef = useRef<HTMLDivElement>(null)
  const [terminalLines, setTerminalLines] = useState<string[]>([])

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: terminalRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        TERMINAL_LINES.forEach((line, i) => {
          setTimeout(() => {
            setTerminalLines((prev) => [...prev, line])
          }, i * 400)
        })
      },
    })
    return () => trigger.kill()
  }, [])

  useEffect(() => {
    if (!shieldRef.current) return
    const ctx = gsap.context(() => {
      gsap.to('.shield-ring', { rotation: 360, duration: 8, repeat: -1, ease: 'none' })
      gsap.to('.shield-glow', { scale: 1.2, opacity: 0.3, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.shield-scan', { rotation: 360, duration: 4, repeat: -1, ease: 'none' })
    }, shieldRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const cards = document.querySelectorAll('.launcher-feature')
    gsap.set(cards, { opacity: 0, y: 30, scale: 0.9 })
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 50%',
      once: true,
      onEnter: () => {
        gsap.to(cards, { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.08, ease: 'back.out(1.5)' })
      },
    })
    return () => st.kill()
  }, [])

  useEffect(() => {
    const hexes = document.querySelectorAll('.hex-cell')
    gsap.set(hexes, { opacity: 0 })
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 70%',
      once: true,
      onEnter: () => {
        gsap.to(hexes, {
          opacity: () => 0.03 + Math.random() * 0.06,
          duration: 0.3,
          stagger: { amount: 1.5, from: 'center', grid: 'auto' },
          ease: 'power2.out',
        })
        hexes.forEach((hex) => {
          gsap.to(hex, {
            opacity: () => 0.02 + Math.random() * 0.08,
            duration: 1 + Math.random() * 2,
            repeat: -1, yoyo: true, ease: 'sine.inOut', delay: Math.random() * 3,
          })
        })
      },
    })
    return () => st.kill()
  }, [])

  return (
    <section ref={sectionRef} id="launcher" className="relative py-32 overflow-hidden bg-[#080810]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="grid grid-cols-12 gap-4 opacity-50 rotate-12 scale-125 -translate-y-20">
          {[...Array(96)].map((_, i) => (
            <div
              key={i}
              className="hex-cell aspect-square bg-primary/10 rounded-sm"
              style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
            />
          ))}
        </div>
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <span
            ref={badgeRef}
            className="inline-flex items-center gap-2 px-4 py-1 text-xs uppercase tracking-widest text-primary border border-primary/30 bg-primary/5 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            Tecnologia Própria
          </span>
          <h2
            ref={titleRef}
            className="font-[var(--font-bebas)] text-5xl md:text-7xl leading-[0.95]"
          >
            <span className="text-foreground">Launcher exclusivo.</span><br />
            <span className="text-primary">Proteção máxima.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {/* Painel Launcher */}
          <div ref={launcherPanelRef} className="relative group">
            <div className="hud-corner hud-corner-tl" />
            <div className="hud-corner hud-corner-tr" />
            <div className="hud-corner hud-corner-bl" />
            <div className="hud-corner hud-corner-br" />

            <div className="glass-panel p-8 h-full">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 border border-primary/30 rounded-sm">
                  <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-[var(--font-bebas)] text-2xl text-foreground">Launcher Próprio</h3>
                  <span className="font-mono text-xs text-primary">DOWNTOWN_LAUNCHER v4.2.1</span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Nosso launcher exclusivo garante a melhor experiência desde o primeiro clique.
                Atualizações automáticas e conexão otimizada com um único botão.
              </p>

              <div ref={terminalRef} className="bg-[#0A0A12] rounded-sm border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2 bg-secondary/50 border-b border-border">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground ml-2">downtown-launcher.exe</span>
                </div>
                <div className="p-4 h-48 overflow-hidden font-mono text-xs space-y-1">
                  {terminalLines.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.includes('[OK]') || line.includes('PRONTO')
                          ? 'text-green-400'
                          : line.includes('LIMPA') || line.includes('NENHUMA')
                          ? 'text-emerald-400'
                          : 'text-muted-foreground'
                      }
                    >
                      {line}
                      {i === terminalLines.length - 1 && (
                        <span className="inline-block w-2 h-3.5 bg-primary/80 ml-1 animate-pulse" />
                      )}
                    </div>
                  ))}
                  {terminalLines.length === 0 && (
                    <div className="text-muted-foreground">
                      <span className="inline-block w-2 h-3.5 bg-primary/80 animate-pulse" />
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-6">
                {['Auto-update', 'Verificação de arquivos', 'Conexão 1-click', 'Cache inteligente'].map((feat) => (
                  <div key={feat} className="launcher-feature flex items-center gap-2 text-sm">
                    <span className="text-primary text-xs">◈</span>
                    <span className="text-muted-foreground">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Painel AntiCheat */}
          <div ref={anticheatPanelRef} className="relative group">
            <div className="hud-corner hud-corner-tl" />
            <div className="hud-corner hud-corner-tr" />
            <div className="hud-corner hud-corner-bl" />
            <div className="hud-corner hud-corner-br" />

            <div className="glass-panel p-8 h-full">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 border border-primary/30 rounded-sm">
                  <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-[var(--font-bebas)] text-2xl text-foreground">AntiCheat Shield</h3>
                  <span className="font-mono text-xs text-green-400">STATUS: ATIVO</span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Sistema anticheat proprietário desenvolvido internamente. Proteção em tempo real
                contra hacks e injeções de código. Tolerância zero com trapaceiros.
              </p>

              <div ref={shieldRef} className="relative flex items-center justify-center py-8">
                <div className="shield-ring absolute w-40 h-40 rounded-full border border-primary/20 border-dashed" />
                <div className="shield-scan absolute w-32 h-32 rounded-full">
                  <div className="absolute top-0 left-1/2 w-px h-16 bg-gradient-to-b from-primary/40 to-transparent origin-bottom" />
                </div>
                <div className="shield-glow absolute w-24 h-24 rounded-full bg-primary/10" />
                <div className="relative z-10 flex items-center justify-center w-20 h-20 bg-primary/10 border border-primary/30 rounded-full">
                  <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div className="absolute top-2 right-8 font-mono text-[10px] text-green-400 opacity-60">MEM_SCAN: OK</div>
                <div className="absolute bottom-2 left-8 font-mono text-[10px] text-green-400 opacity-60">INJ_GUARD: OK</div>
                <div className="absolute top-1/2 -translate-y-1/2 right-2 font-mono text-[10px] text-green-400 opacity-60">NET_WATCH: OK</div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-4">
                <AntiCheatStat value={99.8} suffix="%" label="Taxa de detecção" />
                <AntiCheatStat value={2847} suffix="" label="Cheaters banidos" />
                <AntiCheatStat value={24} suffix="/7" label="Monitoramento" />
              </div>

              <div className="grid grid-cols-2 gap-3 mt-6">
                {['Anti-injection', 'Memory scan', 'Speed detection', 'Mod blocker'].map((feat) => (
                  <div key={feat} className="launcher-feature flex items-center gap-2 text-sm">
                    <span className="text-green-400 text-xs">◉</span>
                    <span className="text-muted-foreground">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <HighlightBar />
      </div>
    </section>
  )
}

// ── Stat do anticheat com count-up ──────────────────
function AntiCheatStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const countRef = useCountUp(value, 2)
  return (
    <div className="text-center">
      <div className="font-[var(--font-bebas)] text-2xl text-foreground">
        <span ref={countRef}>0</span>{suffix}
      </div>
      <div className="text-[11px] text-muted-foreground">{label}</div>
    </div>
  )
}

function HighlightBar() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    const items = bar.querySelectorAll('.highlight-item')
    gsap.set(items, { opacity: 0, y: 20 })
    const st = ScrollTrigger.create({
      trigger: bar, start: 'top 85%', once: true,
      onEnter: () => {
        gsap.to(items, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.5)' })
      },
    })
    return () => st.kill()
  }, [])

  const highlights = [
    { icon: '⚡', label: 'Baixa latência', desc: 'Servidores otimizados' },
    { icon: '⛁', label: 'Proteção total', desc: 'Anticheat proprietário' },
    { icon: '↻', label: 'Auto-update', desc: 'Sem downloads manuais' },
    { icon: '✓', label: 'Fácil de usar', desc: '1 clique para jogar' },
  ]

  return (
    <div ref={barRef} className="glass-panel p-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {highlights.map((item) => (
          <div key={item.label} className="highlight-item flex items-center gap-4 group cursor-default">
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-primary/10 border border-primary/20 rounded-sm text-xl transition-all duration-300 group-hover:bg-primary/20 group-hover:border-primary/40 group-hover:scale-110">
              {item.icon}
            </div>
            <div>
              <div className="text-sm font-medium text-foreground">{item.label}</div>
              <div className="text-xs text-muted-foreground">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}