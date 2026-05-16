'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const navItems = [
  { name: 'Sobre', href: '#sobre' },
  { name: 'Launcher', href: '#launcher' },
  { name: 'Sistemas', href: '#sistemas' },
  { name: 'VIP', href: '#vip' },
  { name: 'Caminhos', href: '#caminhos' },
  { name: 'Galeria', href: '#galeria' },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const navRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.1 })

    if (logoRef.current) {
      gsap.set(logoRef.current, { opacity: 0, x: -20 })
      tl.to(logoRef.current, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 0)
    }

    if (linksRef.current) {
      const links = linksRef.current.children
      gsap.set(links, { opacity: 0, y: -10 })
      tl.to(links, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' }, 0.2)
    }

    if (ctaRef.current) {
      gsap.set(ctaRef.current, { opacity: 0, x: 20 })
      tl.to(ctaRef.current, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 0.4)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)

    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navItems.map((item) => item.href.replace('#', ''))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3, rootMargin: '-20% 0px -50% 0px' }
    )

    sections.forEach((id) => {
      const el = document.getElementById(id)

      if (el) {
        observer.observe(el)
      }
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-background/90 backdrop-blur-lg border-b border-border shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <a ref={logoRef} href="#" className="flex items-center gap-2 group">
              <span className="font-[var(--font-bebas)] text-2xl text-foreground transition-colors duration-300 group-hover:text-primary">
                DOWNTOWN<span className="text-primary">RP</span>
              </span>
            </a>

            <div ref={linksRef} className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '')

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`text-sm font-medium transition-all duration-300 relative group ${
                      isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-primary transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                )
              })}
            </div>

            <div ref={ctaRef} className="hidden md:flex items-center gap-4">
              <a
                href="#discord"
                className="px-5 py-2 bg-primary text-primary-foreground font-semibold text-sm transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(232,56,88,0.3)] relative overflow-hidden group"
              >
                <span className="relative z-10">JOGAR AGORA</span>
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/15 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700 rotate-12" />
                </div>
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((value) => !value)}
              className="md:hidden p-2 text-foreground"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <button
          type="button"
          className="absolute inset-0 bg-background/95 backdrop-blur-lg"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close menu"
        />

        <div
          className={`absolute top-20 left-0 right-0 p-6 transition-transform duration-300 ${
            isMobileMenuOpen ? 'translate-y-0' : '-translate-y-10'
          }`}
        >
          <div className="glass-panel p-6">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-foreground py-2 border-b border-border hover:text-primary transition-colors"
                >
                  {item.name}
                </a>
              ))}

              <a
                href="#discord"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 py-3 text-center bg-primary text-primary-foreground font-semibold"
              >
                JOGAR AGORA
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}