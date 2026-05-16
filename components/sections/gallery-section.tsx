'use client'

import { useEffect, useRef, useState } from 'react'
import { useGsapReveal } from '@/hooks/use-scroll-animations'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const galleryItems = [
  { id: 1, title: 'Perseguição Noturna', category: 'Policia', aspect: 'landscape' },
  { id: 2, title: 'Heist do Banco', category: 'Crime', aspect: 'portrait' },
  { id: 3, title: 'Evento de Corrida', category: 'Eventos', aspect: 'landscape' },
  { id: 4, title: 'Encontro VIP', category: 'Social', aspect: 'landscape' },
  { id: 5, title: 'Operação GOE', category: 'Policia', aspect: 'portrait' },
  { id: 6, title: 'Car Meet', category: 'Eventos', aspect: 'landscape' },
] as const

const filters = ['Todos', 'Policia', 'Crime', 'Eventos', 'Social']

type GalleryItemData = (typeof galleryItems)[number]

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('Todos')
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useGsapReveal<HTMLHeadingElement>({ y: 80, duration: 1.2 })
  const gridRef = useRef<HTMLDivElement>(null)
  const filtersRef = useRef<HTMLDivElement>(null)

  const filteredItems =
    activeFilter === 'Todos'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter)

  useEffect(() => {
    const grid = gridRef.current

    if (!grid) {
      return
    }

    const items = grid.querySelectorAll('.gallery-item')

    gsap.set(items, { opacity: 0, y: 50, scale: 0.9 })

    const st = ScrollTrigger.create({
      trigger: grid,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(items, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
        })
      },
    })

    return () => st.kill()
  }, [])

  useEffect(() => {
    const filters = filtersRef.current

    if (!filters) {
      return
    }

    const btns = filters.querySelectorAll('.filter-btn')

    gsap.set(btns, { opacity: 0, y: 15 })

    const st = ScrollTrigger.create({
      trigger: filters,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(btns, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'back.out(1.5)',
        })
      },
    })

    return () => st.kill()
  }, [])

  useEffect(() => {
    const grid = gridRef.current

    if (!grid) {
      return
    }

    const items = grid.querySelectorAll('.gallery-item')

    gsap.fromTo(
      items,
      { opacity: 0, scale: 0.9, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' }
    )
  }, [activeFilter])

  return (
    <section ref={sectionRef} id="galeria" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 text-xs uppercase tracking-widest text-primary border border-primary/30 bg-primary/5 mb-6">
            Galeria
          </span>

          <h2 ref={titleRef} className="font-[var(--font-bebas)] text-5xl md:text-7xl leading-[0.95]">
            <span className="text-muted-foreground">Momentos</span>{' '}
            <span className="text-primary">cinematográficos</span>
          </h2>
        </div>

        <div ref={filtersRef} className="flex justify-center gap-2 mb-12 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`filter-btn px-4 py-2 text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground border border-border hover:border-primary/50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <GalleryItem
              key={item.id}
              item={item}
              isHovered={hoveredItem === item.id}
              onHover={() => setHoveredItem(item.id)}
              onLeave={() => setHoveredItem(null)}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium transition-all duration-300 hover:border-primary hover:text-primary group relative overflow-hidden"
          >
            <span className="relative z-10">Ver galeria completa</span>
            <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
            <div className="absolute bottom-0 left-0 w-full h-0 bg-primary/10 transition-all duration-300 group-hover:h-full" />
          </a>
        </div>
      </div>
    </section>
  )
}

function GalleryItem({
  item,
  isHovered,
  onHover,
  onLeave,
}: {
  item: GalleryItemData
  isHovered: boolean
  onHover: () => void
  onLeave: () => void
}) {
  const itemRef = useRef<HTMLDivElement>(null)
  const isPortrait = item.aspect === 'portrait'

  useEffect(() => {
    const el = itemRef.current

    if (!el) {
      return
    }

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      gsap.to(el, {
        rotateY: x * 10,
        rotateX: -y * 10,
        duration: 0.4,
        ease: 'power2.out',
      })
    }

    const handleLeave = () => {
      gsap.to(el, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
      })
    }

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)

    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <div
      ref={itemRef}
      className={`gallery-item group relative overflow-hidden cursor-pointer ${isPortrait ? 'row-span-2' : ''}`}
      style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div
        className={`absolute inset-0 z-20 pointer-events-none transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="hud-corner hud-corner-tl" />
        <div className="hud-corner hud-corner-tr" />
        <div className="hud-corner hud-corner-bl" />
        <div className="hud-corner hud-corner-br" />
      </div>

      <div className={`relative ${isPortrait ? 'aspect-[3/4]' : 'aspect-video'} bg-secondary`}>
        <div
          className={`absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />

        <div
          className={`absolute inset-0 overflow-hidden pointer-events-none transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            style={{ animation: 'scanLine 2s linear infinite' }}
          />
        </div>
      </div>

      <div
        className={`absolute inset-0 z-10 flex flex-col justify-end p-4 transition-all duration-300 ${
          isHovered
            ? 'bg-gradient-to-t from-background via-background/80 to-transparent'
            : 'bg-gradient-to-t from-background/60 to-transparent'
        }`}
      >
        <div className={`transition-all duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-80'}`}>
          <span className="inline-block px-2 py-0.5 text-xs text-primary bg-primary/10 border border-primary/20 mb-2">
            {item.category}
          </span>

          <h3 className="font-semibold text-foreground">{item.title}</h3>

          <p
            className={`text-xs text-muted-foreground mt-1 transition-all duration-300 ${
              isHovered ? 'opacity-100 max-h-10' : 'opacity-0 max-h-0'
            }`}
          >
            Clique para ver em tela cheia
          </p>
        </div>
      </div>
    </div>
  )
}