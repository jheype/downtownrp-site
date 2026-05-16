'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return ref
}

export function useParallax<T extends HTMLElement = HTMLDivElement>(speed: number = 0.5) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    gsap.to(element, {
      y: () => speed * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === element) st.kill()
      })
    }
  }, [speed])

  return ref
}

export function useGsapReveal<T extends HTMLElement = HTMLDivElement>(
  options: {
    y?: number
    x?: number
    scale?: number
    rotation?: number
    duration?: number
    delay?: number
    ease?: string
  } = {}
) {
  const ref = useRef<T>(null)
  const {
    y = 60, x = 0, scale = 1, rotation = 0,
    duration = 1, delay = 0, ease = 'power3.out',
  } = options

  useEffect(() => {
    const element = ref.current
    if (!element) return

    gsap.set(element, { opacity: 0, y, x, scale, rotation })

    const st = ScrollTrigger.create({
      trigger: element,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(element, { opacity: 1, y: 0, x: 0, scale: 1, rotation: 0, duration, delay, ease })
      },
    })

    return () => st.kill()
  }, [y, x, scale, rotation, duration, delay, ease])

  return ref
}

export function useStaggerReveal(containerSelector: string, childSelector: string) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const children = container.querySelectorAll(childSelector)
    gsap.set(children, { opacity: 0, y: 50, scale: 0.95 })

    const st = ScrollTrigger.create({
      trigger: container,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(children, {
          opacity: 1, y: 0, scale: 1,
          duration: 0.8, stagger: 0.12, ease: 'power3.out',
        })
      },
    })

    return () => st.kill()
  }, [containerSelector, childSelector])

  return containerRef
}

export function useSplitTextReveal<T extends HTMLElement = HTMLDivElement>(
  options: { type?: 'chars' | 'words'; stagger?: number; duration?: number; y?: number } = {}
) {
  const ref = useRef<T>(null)
  const { type = 'chars', stagger = 0.03, duration = 0.8, y = 40 } = options

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const originalText = element.textContent || ''
    const items = type === 'chars' ? originalText.split('') : originalText.split(' ')

    element.innerHTML = ''
    element.style.display = 'inline'

    const spans = items.map((item, i) => {
      const span = document.createElement('span')
      span.textContent = type === 'chars' ? item : (i < items.length - 1 ? item + '\u00A0' : item)
      span.style.display = 'inline-block'
      span.style.willChange = 'transform, opacity'
      element.appendChild(span)
      return span
    })

    gsap.set(spans, { opacity: 0, y, rotateX: -40 })

    const st = ScrollTrigger.create({
      trigger: element,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(spans, { opacity: 1, y: 0, rotateX: 0, duration, stagger, ease: 'power3.out' })
      },
    })

    return () => {
      st.kill()
      element.textContent = originalText
    }
  }, [type, stagger, duration, y])

  return ref
}

export function useHorizontalScroll<T extends HTMLElement = HTMLDivElement>() {
  const containerRef = useRef<T>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const track = trackRef.current
    if (!container || !track) return

    const totalWidth = track.scrollWidth - container.offsetWidth

    gsap.to(track, {
      x: -totalWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: () => `+=${totalWidth}`,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === container) st.kill()
      })
    }
  }, [])

  return { containerRef, trackRef }
}

export function useCountUp(target: number, duration: number = 2) {
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const st = ScrollTrigger.create({
      trigger: element,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return
        hasAnimated.current = true
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration,
          ease: 'power2.out',
          onUpdate: () => {
            element.textContent = Math.floor(obj.val).toLocaleString('pt-BR')
          },
        })
      },
    })

    return () => st.kill()
  }, [target, duration])

  return ref
}

export function useScrubProgress<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    gsap.fromTo(element,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top 90%',
          end: 'top 40%',
          scrub: 0.5,
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === element) st.kill()
      })
    }
  }, [])

  return ref
}

export function useMagnetic<T extends HTMLElement = HTMLDivElement>(strength: number = 0.3) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      gsap.to(element, { x: x * strength, y: y * strength, duration: 0.4, ease: 'power2.out' })
    }

    const handleMouseLeave = () => {
      gsap.to(element, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    }

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [strength])

  return ref
}

export function useScrollRotate<T extends HTMLElement = HTMLDivElement>(degrees: number = 360) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    gsap.to(element, {
      rotation: degrees,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === element) st.kill()
      })
    }
  }, [degrees])

  return ref
}

export function useClipReveal<T extends HTMLElement = HTMLDivElement>(
  direction: 'left' | 'right' | 'top' | 'bottom' = 'bottom'
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const clips = {
      bottom: { from: 'inset(100% 0% 0% 0%)', to: 'inset(0% 0% 0% 0%)' },
      top:    { from: 'inset(0% 0% 100% 0%)', to: 'inset(0% 0% 0% 0%)' },
      left:   { from: 'inset(0% 100% 0% 0%)', to: 'inset(0% 0% 0% 0%)' },
      right:  { from: 'inset(0% 0% 0% 100%)', to: 'inset(0% 0% 0% 0%)' },
    }

    gsap.set(element, { clipPath: clips[direction].from })

    const st = ScrollTrigger.create({
      trigger: element,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(element, { clipPath: clips[direction].to, duration: 1.2, ease: 'power3.inOut' })
      },
    })

    return () => st.kill()
  }, [direction])

  return ref
}

export function useScrollTilt<T extends HTMLElement = HTMLDivElement>(maxDeg: number = 5) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    gsap.to(element, {
      rotateY: maxDeg,
      rotateX: -maxDeg * 0.5,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === element) st.kill()
      })
    }
  }, [maxDeg])

  return ref
}

export function useScaleReveal<T extends HTMLElement = HTMLDivElement>(
  options: { duration?: number; delay?: number; ease?: string } = {}
) {
  const ref = useRef<T>(null)
  const { duration = 1, delay = 0, ease = 'back.out(1.7)' } = options

  useEffect(() => {
    const element = ref.current
    if (!element) return

    gsap.set(element, { opacity: 0, scale: 0 })

    const st = ScrollTrigger.create({
      trigger: element,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(element, { opacity: 1, scale: 1, duration, delay, ease })
      },
    })

    return () => st.kill()
  }, [duration, delay, ease])

  return ref
}

export function useDrawLine<T extends SVGPathElement = SVGPathElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const length = element.getTotalLength()
    gsap.set(element, { strokeDasharray: length, strokeDashoffset: length })

    gsap.to(element, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 40%',
        scrub: 1,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === element) st.kill()
      })
    }
  }, [])

  return ref
}