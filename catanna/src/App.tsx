import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { motion, useInView, useScroll, useTransform } from 'motion/react'
import { ChevronRight, Heart, Menu, ShoppingCart, User, X } from 'lucide-react'
import { ImageWithFallback } from './app/components/figma/ImageWithFallback'

import catMascot from './imports/unnamed.png'
import logoCircle from './imports/Logo_Circle_White-1.png'
import logoSimple from './imports/Logo_Catanna_Simple.png'
import logoCircleFooter from './imports/Logo_Circle_White-1.png'

const NAV_LINKS = ['Tienda', 'Flores', 'Aceites', 'Vapers', 'Contacto']

const CATEGORIES = [
  { label: 'Flores', color: '#A8FF2E' },
  { label: 'Aceites', color: '#FFC61A' },
  { label: 'Vapers', color: '#FF4FA3' },
  { label: 'Cosmética', color: '#7C4DFF' },
]

const PRODUCTS = [
  {
    name: 'Aceite Full Spectrum',
    category: 'Aceites',
    mg: '1000mg · 30ml',
    price: '54,99€',
    bg: '#FF8A1E',
    desc: 'Máxima potencia para alivio total y bienestar profundo.',
    badge: 'Best Seller',
    emoji: '🫙',
  },
  {
    name: 'Gummies CBD',
    category: 'Comestibles',
    mg: '25mg c/u · 30 uds',
    price: '39,99€',
    bg: '#FF4FA3',
    desc: 'Deliciosas, fáciles de dosificar. Sabor fresa tropical.',
    badge: 'Nuevo',
    emoji: '🍬',
  },
  {
    name: 'Bálsamo Relief',
    category: 'Cosmética',
    mg: '500mg · 60ml',
    price: '32,99€',
    bg: '#7C4DFF',
    desc: 'Alivio muscular y articular de acción rápida.',
    badge: '',
    emoji: '🌿',
  },
  {
    name: 'Cápsulas Sleep',
    category: 'Bienestar',
    mg: '25mg · 30 cáps',
    price: '44,99€',
    bg: '#1F7BFF',
    desc: 'Descanso profundo y reparador cada noche.',
    badge: 'Popular',
    emoji: '💊',
  },
]

const BENEFITS = [
  {
    emoji: '🌱',
    title: 'Alivio Natural',
    desc: 'Sin químicos artificiales. Fórmulas puras derivadas del cáñamo industrial certificado ECO.',
    accent: '#A8FF2E',
  },
  {
    emoji: '🔬',
    title: 'Testado en Lab',
    desc: 'Cada lote verificado por laboratorios independientes. Pureza y potencia garantizadas al 100%.',
    accent: '#FFC61A',
  },
  {
    emoji: '⚡',
    title: 'Acción Rápida',
    desc: 'Resultados visibles en 20–30 min. Biodisponibilidad optimizada para tu bienestar diario.',
    accent: '#FF4FA3',
  },
]

const STEPS = [
  {
    num: '01',
    title: 'Elige tu producto',
    desc: 'Explora el catálogo y selecciona el formato ideal para tus necesidades.',
  },
  {
    num: '02',
    title: 'Úsalo a diario',
    desc: 'Incorpora el CBD a tu rutina. La constancia es la clave para mejores resultados.',
  },
  {
    num: '03',
    title: 'Siente la diferencia',
    desc: 'En semanas notarás mejoras en bienestar, sueño y recuperación muscular.',
  },
]

const TESTIMONIALS = [
  {
    name: 'María G.',
    loc: 'Madrid',
    text: 'El aceite Full Spectrum cambió mi rutina de sueño completamente. Duermo mejor que nunca.',
    product: 'Aceite Full Spectrum',
    color: '#FFC61A',
  },
  {
    name: 'Carlos R.',
    loc: 'Barcelona',
    text: 'Las gummies son increíbles. Sabor genial y el efecto es muy notable. Las recomiendo.',
    product: 'Gummies CBD',
    color: '#A8FF2E',
  },
  {
    name: 'Laura M.',
    loc: 'Valencia',
    text: 'El bálsamo es mágico para mis dolores de espalda. Lo uso después de entrenar.',
    product: 'Bálsamo Relief',
    color: '#FF4FA3',
  },
]

function ParallaxSection({
  children,
  bgColor,
  className = '',
}: {
  children: ReactNode
  bgColor: string
  className?: string
}) {
  const ref = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden border-b-4 border-[#1A120F] ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ y: bgY, backgroundColor: bgColor }}
        className="absolute inset-[-20%] z-0 will-change-transform"
      />
      <div className="relative z-10">{children}</div>
    </section>
  )
}

function Reveal({
  children,
  delay = 0,
  className = '',
  from = 'bottom',
}: {
  children: ReactNode
  delay?: number
  className?: string
  from?: 'bottom' | 'left' | 'right'
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const initial =
    from === 'left'
      ? { opacity: 0, x: -48, y: 0 }
      : from === 'right'
        ? { opacity: 0, x: 48, y: 0 }
        : { opacity: 0, x: 0, y: 48 }

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function CustomCursor() {
  const outer = useRef<HTMLDivElement | null>(null)
  const inner = useRef<HTMLDivElement | null>(null)
  const mouse = useRef({ x: -200, y: -200 })
  const lag = useRef({ x: -200, y: -200 })
  const raf = useRef<number | null>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      if (inner.current) {
        inner.current.style.transform = `translate(${e.clientX - 5}px,${e.clientY - 5}px)`
      }
    }

    const loop = () => {
      lag.current.x += (mouse.current.x - lag.current.x) * 0.1
      lag.current.y += (mouse.current.y - lag.current.y) * 0.1
      if (outer.current) {
        outer.current.style.transform = `translate(${lag.current.x - 18}px,${lag.current.y - 18}px)`
      }
      raf.current = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove)
    raf.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div
        ref={outer}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-9 w-9 rounded-full border-[3px] border-[#FF4FA3] mix-blend-multiply"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={inner}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-[10px] w-[10px] rounded-full bg-[#FF4FA3] mix-blend-multiply"
        style={{ willChange: 'transform' }}
      />
    </>
  )
}

function StickerBtn({
  children,
  bg = '#FF4FA3',
  className = '',
}: {
  children: ReactNode
  bg?: string
  className?: string
}) {
  return (
    <button
      className={`rounded-2xl border-4 border-[#1A120F] font-black text-[#1A120F] shadow-[4px_4px_0px_#1A120F] transition-all duration-200 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[6px_6px_0px_#1A120F] ${className}`}
      style={{ backgroundColor: bg }}
    >
      {children}
    </button>
  )
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const heroRef = useRef<HTMLElement | null>(null)

  const { scrollYProgress: heroP } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const heroCopyY = useTransform(heroP, [0, 1], ['0px', '-100px'])
  const heroCatY = useTransform(heroP, [0, 1], ['0px', '-40px'])
  const heroOpacity = useTransform(heroP, [0, 0.7], [1, 0])

  return (
    <div
      className="min-h-screen bg-[#FFF3D6] text-[#1A120F]"
      style={{ fontFamily: "'Nunito', sans-serif", cursor: 'none' }}
    >
      <CustomCursor />

      <nav className="sticky top-0 z-50 border-b-4 border-[#1A120F]" style={{ backgroundColor: '#FFC61A' }}>
        <div className="mx-auto grid h-[68px] max-w-7xl grid-cols-3 items-center px-5 sm:px-8">
          <a href="#" className="flex items-center select-none">
            <ImageWithFallback src={logoCircle} alt="Catanna" className="h-12 w-12 object-contain" />
          </a>

          <div className="hidden items-center justify-center gap-6 md:flex">
            {NAV_LINKS.map((l) => (
              <a key={l} href="#" className="text-[15px] font-extrabold text-[#1A120F] transition-colors hover:text-[#FF4FA3]">
                {l}
              </a>
            ))}
          </div>

          <div className="hidden items-center justify-end gap-4 md:flex">
            <button className="text-[#1A120F] transition-colors hover:text-[#FF4FA3]" aria-label="Cuenta">
              <User size={22} strokeWidth={2.5} />
            </button>
            <button className="text-[#1A120F] transition-colors hover:text-[#FF4FA3]" aria-label="Wishlist">
              <Heart size={22} strokeWidth={2.5} />
            </button>
            <button className="relative text-[#1A120F] transition-colors hover:text-[#FF4FA3]" aria-label="Carrito">
              <ShoppingCart size={22} strokeWidth={2.5} />
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#1A120F] text-[10px] font-black text-[#1A120F]" style={{ backgroundColor: '#FF4FA3' }}>
                2
              </span>
            </button>
          </div>

          <div className="col-span-2 flex justify-end md:hidden">
            <button className="p-1 text-[#1A120F]" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menú">
              {mobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="flex flex-col gap-3 border-t-4 border-[#1A120F] px-6 pb-5 pt-4 md:hidden">
            {NAV_LINKS.map((l) => (
              <a key={l} href="#" className="text-lg font-extrabold text-[#1A120F]">
                {l}
              </a>
            ))}
          </div>
        )}
      </nav>

      <section
        ref={heroRef}
        className="flex min-h-[90vh] items-center overflow-hidden border-b-4 border-[#1A120F]"
        style={{ backgroundColor: '#FFC61A' }}
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-0 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-0">
          <motion.div
            style={{ y: heroCopyY, opacity: heroOpacity }}
            className="order-2 py-10 will-change-transform md:order-1 md:py-24"
          >
            <Reveal>
              <p className="mb-5 text-xs font-black uppercase tracking-widest text-[#1A120F] opacity-60">
                CBD Premium · España
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <ImageWithFallback
                src={logoSimple}
                alt="Catanna"
                className="mb-6 w-full max-w-[380px] object-contain"
              />
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mb-8 max-w-sm text-lg font-bold leading-relaxed text-[#1A120F] opacity-80">
                Formulaciones premium de CBD para alivio, descanso y bienestar diario. Sin psicoactivos, con resultados reales.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mb-8 flex flex-wrap gap-3">
                <StickerBtn bg="#FF4FA3" className="px-7 py-3 text-base">Ver productos →</StickerBtn>
                <StickerBtn bg="#FFF3D6" className="px-7 py-3 text-base">Aprender más</StickerBtn>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {['#FF8A1E', '#7C4DFF', '#FF4FA3', '#1F7BFF', '#A8FF2E'].map((c, i) => (
                    <div
                      key={i}
                      className="flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-[#1A120F] text-sm font-black text-[#1A120F]"
                      style={{ backgroundColor: c }}
                    >
                      {['M', 'C', 'L', 'J', 'A'][i]}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-lg text-[#FF4FA3]">★</span>
                    ))}
                  </div>
                  <p className="text-xs font-black text-[#1A120F] opacity-70">+4.200 clientes satisfechos</p>
                </div>
              </div>
            </Reveal>
          </motion.div>

          <motion.div
            style={{ y: heroCatY }}
            className="order-1 flex h-full items-end justify-center will-change-transform md:order-2"
          >
            <motion.div
              animate={{ y: [0, -16, 0], rotate: [0, 1.2, -1.2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ImageWithFallback
                src={catMascot}
                alt="Mascota Catanna"
                className="w-full max-w-[360px] object-contain md:max-w-none md:w-full"
                style={{ maxHeight: '85vh' }}
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ParallaxSection bgColor="#FFF3D6" className="py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <Reveal from="left">
              <div>
                <p className="mb-1 text-xs font-black uppercase tracking-widest opacity-50">Colección destacada</p>
                <h2 className="text-3xl text-[#1A120F] md:text-4xl" style={{ fontFamily: "'Paytone One', sans-serif" }}>
                  Explora por categoría
                </h2>
              </div>
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <div className="flex flex-wrap gap-3">
                {CATEGORIES.map((cat) => (
                  <motion.a
                    key={cat.label}
                    href="#"
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="inline-flex items-center gap-1.5 rounded-full border-4 border-[#1A120F] px-5 py-2 text-sm font-black text-[#1A120F] shadow-[3px_3px_0px_#1A120F]"
                    style={{ backgroundColor: cat.color }}
                  >
                    {cat.label} <ChevronRight size={14} strokeWidth={3} />
                  </motion.a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </ParallaxSection>

      <ParallaxSection bgColor="#FFF3D6" className="py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex items-end justify-between">
            <Reveal from="left">
              <div>
                <p className="mb-1 text-xs font-black uppercase tracking-widest opacity-50">Lo más vendido</p>
                <h2 className="text-4xl text-[#1A120F] md:text-5xl" style={{ fontFamily: "'Paytone One', sans-serif" }}>
                  Productos destacados
                </h2>
              </div>
            </Reveal>
            <Reveal from="right">
              <a href="#" className="hidden items-center gap-1 text-sm font-black text-[#1A120F] underline underline-offset-4 transition-colors hover:text-[#FF4FA3] sm:inline-flex">
                Ver todos <ChevronRight size={14} strokeWidth={3} />
              </a>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6, boxShadow: '8px 8px 0px #1A120F' }}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border-4 border-[#1A120F] bg-[#FFF3D6] shadow-[5px_5px_0px_#1A120F] transition-shadow"
                >
                  <div className="relative flex h-[240px] items-center justify-center border-b-4 border-[#1A120F] text-7xl" style={{ backgroundColor: p.bg }}>
                    {p.emoji}
                    {p.badge && (
                      <span className="absolute left-3 top-3 rounded-full border-2 border-[#1A120F] px-3 py-1 text-xs font-black text-[#1A120F] shadow-[2px_2px_0px_#1A120F]" style={{ backgroundColor: '#FFC61A' }}>
                        {p.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="mb-1 text-xs font-black uppercase tracking-widest text-[#7C4DFF]">{p.category}</p>
                    <h3 className="mb-1 text-lg leading-tight text-[#1A120F]" style={{ fontFamily: "'Paytone One', sans-serif" }}>
                      {p.name}
                    </h3>
                    <p className="mb-3 text-xs font-bold text-[#1A120F] opacity-55">{p.mg}</p>
                    <p className="mb-4 flex-1 text-sm font-bold leading-relaxed text-[#1A120F] opacity-65">
                      {p.desc}
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="text-2xl text-[#1A120F]" style={{ fontFamily: "'Paytone One', sans-serif" }}>
                        {p.price}
                      </span>
                      <a href="#" className="inline-flex items-center gap-1 text-sm font-black text-[#1A120F] underline underline-offset-2 transition-colors hover:text-[#FF4FA3]">
                        Ver producto <ChevronRight size={13} strokeWidth={3} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </ParallaxSection>

      <ParallaxSection bgColor="#7C4DFF" className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-12">
              <p className="mb-2 text-xs font-black uppercase tracking-widest text-[#FFF3D6] opacity-60">Por qué elegirnos</p>
              <h2
                className="text-4xl text-[#FFF3D6] md:text-5xl"
                style={{ fontFamily: "'Paytone One', sans-serif", WebkitTextStroke: '2px #1A120F' }}
              >
                ¿POR QUÉ CATANNA?
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {BENEFITS.map((b, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border-4 border-[#1A120F] bg-[#FFF3D6] p-7 shadow-[5px_5px_0px_#1A120F]"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border-4 border-[#1A120F] text-2xl shadow-[3px_3px_0px_#1A120F]" style={{ backgroundColor: b.accent }}>
                    {b.emoji}
                  </div>
                  <h3 className="mb-2 text-xl text-[#1A120F]" style={{ fontFamily: "'Paytone One', sans-serif" }}>
                    {b.title}
                  </h3>
                  <p className="text-sm font-bold leading-relaxed text-[#1A120F] opacity-70">
                    {b.desc}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </ParallaxSection>

      <ParallaxSection bgColor="#1F7BFF" className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-12">
              <p className="mb-2 text-xs font-black uppercase tracking-widest text-[#FFF3D6] opacity-60">El proceso</p>
              <h2
                className="text-4xl text-[#FFF3D6] md:text-5xl"
                style={{ fontFamily: "'Paytone One', sans-serif", WebkitTextStroke: '2px #1A120F' }}
              >
                ¿CÓMO FUNCIONA?
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={i} delay={i * 0.14}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border-4 border-[#1A120F] bg-[#FFF3D6] p-7 shadow-[5px_5px_0px_#1A120F]"
                >
                  <div
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border-4 border-[#1A120F] shadow-[3px_3px_0px_#1A120F]"
                    style={{ backgroundColor: '#FFC61A', fontFamily: "'Paytone One', sans-serif", color: '#1A120F', fontSize: '1.2rem' }}
                  >
                    {s.num}
                  </div>
                  <h3 className="mb-2 text-xl text-[#1A120F]" style={{ fontFamily: "'Paytone One', sans-serif" }}>
                    {s.title}
                  </h3>
                  <p className="text-sm font-bold leading-relaxed text-[#1A120F] opacity-70">
                    {s.desc}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </ParallaxSection>

      <ParallaxSection bgColor="#FF8A1E" className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-12">
              <p className="mb-2 text-xs font-black uppercase tracking-widest text-[#1A120F] opacity-60">Reseñas</p>
              <h2 className="text-4xl text-[#1A120F] md:text-5xl" style={{ fontFamily: "'Paytone One', sans-serif" }}>
                Lo que dicen
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="flex flex-col gap-3 rounded-2xl border-4 border-[#1A120F] bg-[#FFF3D6] p-6 shadow-[5px_5px_0px_#1A120F]"
                >
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="text-lg text-[#FFC61A]">★</span>
                    ))}
                  </div>
                  <p className="flex-1 font-bold leading-relaxed text-[#1A120F]">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between border-t-2 border-[#1A120F]/10 pt-2">
                    <div>
                      <p className="font-black text-[#1A120F]">{t.name}</p>
                      <p className="text-xs font-bold text-[#7C4DFF]">{t.loc}</p>
                    </div>
                    <span className="rounded-full border-2 border-[#1A120F] px-3 py-1 text-xs font-black text-[#1A120F] shadow-[2px_2px_0px_#1A120F]" style={{ backgroundColor: t.color }}>
                      {t.product}
                    </span>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </ParallaxSection>

      <ParallaxSection bgColor="#FF4FA3" className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-2">
          <Reveal from="left">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-widest text-[#1A120F] opacity-60">Únete a la familia</p>
              <h2 className="mb-5 text-[clamp(2.6rem,5.5vw,4.2rem)] leading-none text-[#1A120F]" style={{ fontFamily: "'Paytone One', sans-serif" }}>
                EMPIEZA TU<br />
                <span style={{ color: '#FFC61A', WebkitTextStroke: '2px #1A120F' }}>CAMINO</span><br />
                AL BIENESTAR
              </h2>
              <p className="mb-8 max-w-md text-base font-bold leading-relaxed text-[#1A120F] opacity-75">
                Únete a más de 4.200 personas que ya transformaron su bienestar con Catanna.
              </p>
              <div className="flex flex-wrap gap-3">
                <StickerBtn bg="#FFC61A" className="px-8 py-3.5 text-base">Comprar ahora →</StickerBtn>
                <StickerBtn bg="#FFF3D6" className="px-8 py-3.5 text-base">Consulta gratuita</StickerBtn>
              </div>
            </div>
          </Reveal>

          <Reveal from="right" delay={0.15}>
            <div className="flex flex-wrap gap-3">
              {['✓ Envío gratis +40€', '✓ Devolución 30 días', '✓ Pago 100% seguro', '✓ Atención 24h'].map((tag, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.04, y: -2 }}
                  className="flex items-center gap-2 rounded-2xl border-4 border-[#1A120F] bg-[#FFF3D6] px-5 py-4 font-black text-[#1A120F] shadow-[4px_4px_0px_#1A120F]"
                >
                  <span className="text-[#7C4DFF]">✓</span> {tag.slice(2)}
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </ParallaxSection>

      <footer className="bg-[#1A120F] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <ImageWithFallback
                src={logoCircleFooter}
                alt="Catanna"
                className="mb-3 h-16 w-16 rounded-full object-contain"
                style={{ boxShadow: '0 0 0 4px #ffffff' }}
              />
              <p className="mb-6 max-w-xs text-sm font-bold leading-relaxed" style={{ color: 'rgba(255,243,214,0.6)' }}>
                CBD premium para una vida más plena. Natural, verificado y efectivo desde 2021.
              </p>
              <div className="flex gap-3">
                {['IG', 'TK', 'FB', 'YT'].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#FFF3D6] text-xs font-black text-[#1A120F] transition-colors hover:bg-[#FF4FA3]"
                    style={{ backgroundColor: '#FFC61A' }}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-base" style={{ fontFamily: "'Paytone One', sans-serif", color: '#FFC61A' }}>
                Tienda
              </h4>
              {['Aceites CBD', 'Gummies', 'Bálsamos', 'Cápsulas', 'Packs Ahorro'].map((l) => (
                <a key={l} href="#" className="mb-2 block text-sm font-bold transition-colors hover:text-[#FF4FA3]" style={{ color: 'rgba(255,243,214,0.6)' }}>
                  {l}
                </a>
              ))}
            </div>

            <div>
              <h4 className="mb-4 text-base" style={{ fontFamily: "'Paytone One', sans-serif", color: '#FFC61A' }}>
                Ayuda
              </h4>
              {['FAQ', 'Cómo usar CBD', 'Envíos', 'Devoluciones', 'Contacto'].map((l) => (
                <a key={l} href="#" className="mb-2 block text-sm font-bold transition-colors hover:text-[#FF4FA3]" style={{ color: 'rgba(255,243,214,0.6)' }}>
                  {l}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row" style={{ borderColor: 'rgba(255,243,214,0.12)' }}>
            <p className="text-xs font-bold" style={{ color: 'rgba(255,243,214,0.4)' }}>
              © 2024 Catanna. Todos los derechos reservados.
            </p>
            <p className="text-center text-xs font-bold" style={{ color: 'rgba(255,243,214,0.4)' }}>
              Producto no destinado a diagnosticar, tratar o curar enfermedades.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}