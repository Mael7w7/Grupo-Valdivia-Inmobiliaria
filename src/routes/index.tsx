import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useInView } from "framer-motion";
import {
  MapPin, TrendingUp, ShieldCheck, FileText, Wallet, HandshakeIcon,
  ArrowRight, ArrowUp, Check, Star, Phone, Mail, MapPinned,
  Facebook, Instagram, Youtube, Menu, X, Play, Sparkles,
} from "lucide-react";
import { LogoImage } from "@/components/logo";
import heroImg from "@/assets/hero-huaral.jpg";
import heroVideo from "@/assets/hero-video.mp4";
import projChancay from "@/assets/project-chancay.jpg";
import projHuaral from "@/assets/project-huaral-1.jpg";
import projMirador from "@/assets/project-mirador.jpg";
import gal1 from "@/assets/gallery-1.jpg";
import gal2 from "@/assets/gallery-2.jpg";
import gal3 from "@/assets/gallery-3.jpg";
import gal4 from "@/assets/gallery-4.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

/* ------------------------------------------------------------------ */
/* Ambient FX                                                          */
/* ------------------------------------------------------------------ */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 25, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand via-[oklch(0.78_0.19_50)] to-brand"
    />
  );
}

function Bubbles({ count = 14, tone = "brand", className = "" }: { count?: number; tone?: "brand" | "white"; className?: string }) {
  // deterministic pseudo-random so SSR & CSR match
  const items = Array.from({ length: count }, (_, i) => {
    const seed = (i + 1) * 9301;
    const rnd = (n: number) => ((Math.sin(seed * (n + 1)) + 1) / 2);
    const size = 12 + rnd(1) * 90;
    return {
      left: rnd(2) * 100,
      size,
      delay: rnd(3) * 12,
      duration: 14 + rnd(4) * 14,
      opacity: 0.15 + rnd(5) * 0.5,
    };
  });
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {items.map((b, i) => (
        <span
          key={i}
          className="absolute bottom-[-10%] rounded-full"
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            background: tone === "white"
              ? "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(255,255,255,0.05) 60%, transparent 70%)"
              : "radial-gradient(circle at 30% 30%, oklch(0.85 0.16 55 / 0.9), oklch(0.68 0.22 40 / 0.15) 55%, transparent 70%)",
            opacity: b.opacity,
            filter: "blur(1px)",
            animation: `bubble-rise ${b.duration}s linear ${b.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Blobs({ variant = "warm" }: { variant?: "warm" | "cool" }) {
  const a = variant === "warm" ? "oklch(0.78 0.19 45 / 0.35)" : "oklch(0.85 0.06 220 / 0.35)";
  const b = variant === "warm" ? "oklch(0.68 0.22 40 / 0.28)" : "oklch(0.7 0.14 250 / 0.28)";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -left-24 top-10 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: a, animation: "blob-drift 18s ease-in-out infinite" }} />
      <div className="absolute -right-32 bottom-0 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ background: b, animation: "blob-drift 22s ease-in-out infinite reverse" }} />
    </div>
  );
}

/**
 * Progressive reveal: adds `is-visible` to any `.reveal` child once it
 * enters the viewport. Stagger via inline style `--reveal-delay`.
 */
function useRevealOnScroll() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const target = e.target as HTMLElement;
            const delay = target.dataset.delay ?? "0";
            target.style.transitionDelay = `${delay}ms`;
            target.classList.add("is-visible");
            io.unobserve(target);
          }
        });
      },
      { rootMargin: "-8% 0px -6% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#contacto", label: "Contacto" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)]" : "bg-transparent"}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <a href="#inicio" className="flex items-center gap-2.5">
          <LogoImage size="sm" />
          <div className="hidden sm:block leading-tight">
            <div className={`font-display font-bold text-[15px] tracking-tight ${scrolled ? "text-ink" : "text-white"}`}>Grupo Valdivia</div>
            <div className={`text-[10px] uppercase tracking-[0.18em] ${scrolled ? "text-muted-foreground" : "text-white/70"}`}>Inversión Inmobiliaria</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}
              className={`relative px-4 py-2 text-sm font-medium transition-colors group ${scrolled ? "text-ink hover:text-brand" : "text-white/90 hover:text-white"}`}>
              {n.label}
              <span className="absolute inset-x-4 -bottom-0.5 h-[2px] scale-x-0 origin-left bg-brand transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contacto" className="hidden md:inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(255,106,0,0.6)] transition-all hover:scale-[1.03] hover:shadow-[0_18px_40px_-12px_rgba(255,106,0,0.75)]">
            Agenda una visita <ArrowRight className="h-4 w-4" />
          </a>
          <button aria-label="Menu" onClick={() => setOpen((o) => !o)}
            className={`lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full ${scrolled ? "bg-ink/5 text-ink" : "bg-white/10 text-white backdrop-blur"}`}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t">
            <div className="mx-auto max-w-7xl px-5 py-4 flex flex-col gap-1">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-ink font-medium hover:bg-brand-soft hover:text-brand">
                  {n.label}
                </a>
              ))}
              <a href="#contacto" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white">
                Agenda una visita <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const stats = [
    "Más de 500 terrenos vendidos",
    "Asesoría personalizada",
    "Documentación en regla",
    "Financiamiento disponible",
  ];
  return (
    <section id="inicio" ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        {/* Video Background */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        
        {/* Overlays for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/50 to-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 pt-32 lg:px-8 lg:pb-24">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-brand" /> Huaral · Chancay · Perú
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-6 max-w-4xl text-balance font-display text-[42px] font-bold leading-[1.02] text-white sm:text-6xl lg:text-[80px]">
          Invierte hoy en el <span className="italic text-brand">terreno</span> de tus sueños.
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 max-w-2xl text-lg text-white/85 sm:text-xl">
          Terrenos en Huaral y Chancay con alta proyección de valorización. Compra de manera segura con Grupo Valdivia.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#proyectos"
            className="group btn-shine inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-semibold text-white shadow-[0_20px_50px_-15px_rgba(255,106,0,0.7)] transition-all hover:scale-[1.04] hover:shadow-[0_25px_60px_-15px_rgba(255,106,0,0.85)]">
            Ver proyectos
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#contacto"
            className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white hover:text-ink">
            <Play className="h-4 w-4" />
            Solicitar información
          </a>
        </motion.div>

        <motion.ul initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.9 } } }}
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <motion.li key={s} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur-md">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-white">
                <Check className="h-4 w-4" />
              </span>
              <span className="min-w-0 font-medium">{s}</span>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <div className="h-10 w-6 rounded-full border border-white/30 p-1">
          <div className="h-2 w-full rounded-full bg-white/80 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, subtitle, center = true }: { eyebrow: string; title: React.ReactNode; subtitle?: string; center?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7 }}
      className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
        <span className="h-1 w-1 rounded-full bg-brand" /> {eyebrow}
      </span>
      <h2 className="mt-4 text-balance font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">{title}</h2>
      {subtitle && <p className="mt-5 text-lg text-muted-foreground">{subtitle}</p>}
    </motion.div>
  );
}

const FEATURES = [
  { icon: MapPin, title: "Excelente ubicación", desc: "Terrenos estratégicos en zonas de alta demanda de Huaral y Chancay." },
  { icon: TrendingUp, title: "Alta valorización", desc: "Proyección de plusvalía por el mega puerto y nuevos accesos viales." },
  { icon: ShieldCheck, title: "Compra segura", desc: "Transacciones respaldadas legalmente en cada etapa del proceso." },
  { icon: FileText, title: "Documentación legal", desc: "Título de propiedad e inscripción en Registros Públicos incluidos." },
  { icon: Wallet, title: "Financiamiento", desc: "Cuotas flexibles adaptadas a tu perfil de inversión sin intereses ocultos." },
  { icon: HandshakeIcon, title: "Atención personalizada", desc: "Un asesor dedicado desde la primera visita hasta la firma final." },
];

function Features() {
  return (
    <section id="nosotros" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid-brand opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" aria-hidden />
      <Blobs variant="warm" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle
          eyebrow="¿Por qué elegirnos?"
          title={<>Una forma <span className="text-brand">moderna y segura</span> de invertir en tierra.</>}
          subtitle="Más de una década acompañando a familias e inversionistas a construir patrimonio real en el norte chico de Lima."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-brand/30 hover:shadow-[0_30px_60px_-25px_rgba(255,106,0,0.35)]">
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-all duration-500 group-hover:bg-brand group-hover:text-white group-hover:rotate-[-6deg]">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-ink transition-colors group-hover:text-brand">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROJECTS = [
  { img: projChancay, name: "Mirador de Chancay", location: "Chancay, Lima", price: "US$ 12,900", area: "120 m²", tag: "Nuevo" },
  { img: projHuaral, name: "Valle Verde Huaral", location: "Huaral, Lima", price: "US$ 9,500", area: "150 m²", tag: "Últimos lotes" },
  { img: projMirador, name: "Bahía Bicentenario", location: "Chancay, Lima", price: "US$ 18,400", area: "200 m²", tag: "Premium" },
];

function Projects() {
  return (
    <section id="proyectos" className="relative bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionTitle center={false}
            eyebrow="Proyectos"
            title={<>Terrenos seleccionados con <span className="text-brand">potencial real</span>.</>}
          />
          <a href="#contacto" className="hidden lg:inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-5 py-3 text-sm font-semibold text-ink transition-all hover:border-brand hover:text-brand">
            Ver todos <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <motion.article key={p.name}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group relative flex flex-col overflow-hidden rounded-[28px] bg-card shadow-[0_10px_40px_-20px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_-30px_rgba(0,0,0,0.25)]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.name} loading="lazy" width={1280} height={960}
                  className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand backdrop-blur">{p.tag}</span>
                <div className="absolute inset-x-4 bottom-4 flex translate-y-6 items-center justify-between opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-sm font-medium text-white">Ver proyecto</span>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-brand text-white shadow-lg">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-brand" /> {p.location}
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{p.name}</h3>
                <div className="mt-5 flex items-end justify-between border-t pt-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Desde</div>
                    <div className="font-display text-2xl font-bold text-ink">{p.price}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Área</div>
                    <div className="font-display text-2xl font-bold text-ink">{p.area}</div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

const BENEFITS = [
  { title: "Alta plusvalía", desc: "El Mega Puerto de Chancay está impulsando el valor de los terrenos hasta un 30% anual.", img: projMirador },
  { title: "Ideal para vivienda e inversión", desc: "Zonas con servicios cercanos, áreas verdes y proyección urbana consolidada.", img: projHuaral },
  { title: "Documentación completa", desc: "Entregamos título inscrito en SUNARP, planos, memoria descriptiva y minuta.", img: projChancay },
];

function Benefits() {
  return (
    <section id="beneficios" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle
          eyebrow="Beneficios"
          title={<>Razones concretas para <span className="text-brand">invertir con nosotros</span>.</>}
        />
        <div className="mt-20 space-y-24">
          {BENEFITS.map((b, i) => {
            const reverse = i % 2 === 1;
            return (
              <div key={b.title} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <motion.div initial={{ opacity: 0, x: reverse ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
                  <div className="relative">
                    <div className="absolute -inset-4 rounded-[36px] bg-brand/10 blur-2xl" />
                    <img src={b.img} alt={b.title} loading="lazy" width={1280} height={960}
                      className="relative aspect-[5/4] w-full rounded-[28px] object-cover shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35)]" />
                    <div className="absolute -bottom-6 -right-6 hidden lg:block">
                      <div className="glass rounded-2xl p-4 shadow-[var(--shadow-soft)] animate-[float-slow_6s_ease-in-out_infinite]">
                        <div className="flex items-center gap-3">
                          <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white"><TrendingUp className="h-5 w-5" /></div>
                          <div>
                            <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Valorización</div>
                            <div className="font-display font-bold text-ink">+30% / año</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: reverse ? -60 : 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: 0.1 }}>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">0{i + 1} · Beneficio</div>
                  <h3 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">{b.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{b.desc}</p>
                  <ul className="mt-6 space-y-2 text-sm text-ink">
                    {["Áreas verdes y calles asfaltadas", "Servicios básicos cercanos", "Zonificación urbana aprobada"].map((li) => (
                      <li key={li} className="flex items-center gap-3">
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-soft text-brand"><Check className="h-3 w-3" /></span>
                        {li}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const items = [
    { src: gal1, h: "row-span-2" },
    { src: gal2, h: "" },
    { src: gal3, h: "" },
    { src: gal4, h: "row-span-2" },
    { src: projHuaral, h: "" },
    { src: projChancay, h: "" },
  ];
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle eyebrow="Galería" title={<>Vive el <span className="text-brand">entorno</span> antes de decidir.</>} />
        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {items.map((it, i) => (
            <motion.button key={i} onClick={() => setOpen(it.src)}
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className={`group relative overflow-hidden rounded-2xl ${it.h}`}>
              <img src={it.src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/40" />
              <div className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand shadow-xl">
                  <ArrowRight className="h-5 w-5 -rotate-45" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/80 backdrop-blur-md p-6" onClick={() => setOpen(null)}>
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              src={open} alt="" className="max-h-[85vh] max-w-[92vw] rounded-2xl shadow-2xl" />
            <button className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full bg-white text-ink"><X className="h-5 w-5" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Location() {
  return (
    <section id="ubicacion" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle eyebrow="Ubicación" title={<>Estamos donde el <span className="text-brand">crecimiento</span> sucede.</>} />
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="mt-14 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)]">
            <div className="aspect-[16/10] w-full">
              <iframe
                title="Ubicación Grupo Valdivia"
                src="https://www.google.com/maps?q=Huaral,+Peru&z=10&output=embed"
                className="h-full w-full grayscale-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="pointer-events-none absolute left-6 top-6 flex gap-2">
              {["Huaral", "Chancay"].map((c) => (
                <span key={c} className="pointer-events-auto rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-ink shadow-md backdrop-blur">
                  <MapPin className="mr-1 inline h-3.5 w-3.5 text-brand" /> {c}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center gap-4">
            {[
              { city: "Huaral", desc: "Ciudad agrícola en expansión, a 80 km al norte de Lima.", km: "80 km" },
              { city: "Chancay", desc: "Sede del nuevo Mega Puerto que dinamiza toda la región.", km: "78 km" },
            ].map((l) => (
              <div key={l.city} className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-brand/40 hover:shadow-lg">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                  <MapPinned className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-ink">{l.city}</h4>
                    <span className="text-xs font-medium text-brand">{l.km} de Lima</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{l.desc}</p>
                </div>
              </div>
            ))}
            <a href="https://www.google.com/maps/dir/?api=1&destination=Huaral,+Peru" target="_blank" rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition-all hover:bg-brand">
              Cómo llegar <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  { name: "Carmen Ríos", role: "Inversionista, Lima", text: "Compré dos terrenos en Chancay y la valorización superó mis expectativas. El proceso fue impecable.", avatar: "CR" },
  { name: "Luis Mendoza", role: "Empresario", text: "La documentación llegó en tiempo récord y el asesor estuvo pendiente en cada paso. Muy profesionales.", avatar: "LM" },
  { name: "María Torres", role: "Familia Torres", text: "Encontramos el terreno ideal para construir la casa de nuestros sueños. Financiamiento flexible y sin sorpresas.", avatar: "MT" },
  { name: "Andrés Peña", role: "Arquitecto", text: "Recomiendo Grupo Valdivia por la seriedad y la ubicación estratégica de sus proyectos.", avatar: "AP" },
];

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="bg-ink py-24 sm:py-32 text-white overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            <span className="h-1 w-1 rounded-full bg-brand" /> Testimonios
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">Lo que dicen quienes ya invirtieron.</h2>
        </div>

        <div className="relative mt-14 h-[280px] sm:h-[240px]">
          <AnimatePresence mode="wait">
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.6 }}
              className="absolute inset-0 mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md sm:p-10">
              <div className="flex gap-1 text-brand">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-brand" />)}
              </div>
              <p className="mt-4 text-xl leading-relaxed text-white/90 sm:text-2xl">"{TESTIMONIALS[i].text}"</p>
              <div className="mt-6 flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-brand font-display font-bold text-white">
                  {TESTIMONIALS[i].avatar}
                </div>
                <div>
                  <div className="font-semibold">{TESTIMONIALS[i].name}</div>
                  <div className="text-sm text-white/60">{TESTIMONIALS[i].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {TESTIMONIALS.map((_, k) => (
            <button key={k} onClick={() => setI(k)}
              aria-label={`Testimonio ${k + 1}`}
              className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-brand" : "w-2 bg-white/25"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ to, suffix = "", duration = 2 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const step = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / (duration * 1000), 1);
      setN(Math.floor(p * to));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to, duration]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Stats() {
  const items = [
    { n: 500, suffix: "+", label: "Clientes satisfechos" },
    { n: 300, suffix: "+", label: "Terrenos vendidos" },
    { n: 100, suffix: "%", label: "Documentación segura" },
    { n: 10, suffix: " años", label: "de experiencia" },
  ];
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-border bg-gradient-to-br from-white to-brand-soft/50 p-10 shadow-[0_20px_60px_-30px_rgba(255,106,0,0.35)] sm:p-14">
          <Bubbles count={10} tone="brand" className="opacity-70" />
          <div className="relative">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-5xl font-bold text-ink sm:text-6xl">
                  <Counter to={s.n} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm font-medium uppercase tracking-widest text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Record<string, string> = {};
    if (!String(fd.get("nombre") || "").trim()) errs.nombre = "Requerido";
    if (!String(fd.get("apellido") || "").trim()) errs.apellido = "Requerido";
    const email = String(fd.get("correo") || "").trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errs.correo = "Correo inválido";
    if (!String(fd.get("telefono") || "").trim()) errs.telefono = "Requerido";
    if (!fd.get("acepto")) errs.acepto = "Debes aceptar";
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setStatus("success");
      e.currentTarget.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } else {
      setStatus("error");
    }
  }
  const field = "w-full rounded-2xl border border-border bg-white px-5 py-4 text-sm text-ink placeholder:text-muted-foreground/70 outline-none transition-all focus:border-brand focus:ring-4 focus:ring-brand/15";
  return (
    <section id="contacto" className="bg-surface py-24 sm:py-32">
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <div className="pointer-events-none absolute -top-24 left-1/2 -z-0 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" aria-hidden />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <SectionTitle center={false} eyebrow="Contacto"
              title={<>Hablemos de tu <span className="text-brand">próxima inversión</span>.</>}
              subtitle="Cuéntanos qué buscas. Un asesor se pondrá en contacto contigo en menos de 24 horas." />
            <div className="mt-8 space-y-3">
              {[
                { icon: Phone, label: "+51 999 888 777" },
                { icon: Mail, label: "ventas@grupovaldivia.pe" },
                { icon: MapPinned, label: "Av. Los Constructores 245, Huaral" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-3 text-ink">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand"><c.icon className="h-4 w-4" /></span>
                  <span className="text-sm font-medium">{c.label}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.form onSubmit={onSubmit}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="rounded-[28px] border border-border bg-white p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)] sm:p-10" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <input name="nombre" placeholder="Nombre" className={field} />
                {errors.nombre && <p className="mt-1 text-xs text-red-500">{errors.nombre}</p>}
              </div>
              <div>
                <input name="apellido" placeholder="Apellido" className={field} />
                {errors.apellido && <p className="mt-1 text-xs text-red-500">{errors.apellido}</p>}
              </div>
              <div>
                <input name="correo" type="email" placeholder="Correo electrónico" className={field} />
                {errors.correo && <p className="mt-1 text-xs text-red-500">{errors.correo}</p>}
              </div>
              <div>
                <input name="telefono" placeholder="Teléfono" className={field} />
                {errors.telefono && <p className="mt-1 text-xs text-red-500">{errors.telefono}</p>}
              </div>
              <input name="ciudad" placeholder="Ciudad" className={field} />
              <select name="proyecto" className={field} defaultValue="">
                <option value="" disabled>Proyecto de interés</option>
                <option>Mirador de Chancay</option>
                <option>Valle Verde Huaral</option>
                <option>Bahía Bicentenario</option>
              </select>
              <textarea name="mensaje" placeholder="Cuéntanos más sobre tu proyecto" rows={4} className={`${field} sm:col-span-2 resize-none`} />
            </div>
            <label className="mt-5 flex items-start gap-3 text-sm text-muted-foreground">
              <input name="acepto" type="checkbox" className="mt-0.5 h-4 w-4 accent-[oklch(0.68_0.22_40)]" />
              <span>Acepto el tratamiento de datos personales conforme a la política de privacidad.</span>
            </label>
            {errors.acepto && <p className="mt-1 text-xs text-red-500">{errors.acepto}</p>}
            <button type="submit"
              className="mt-6 group btn-shine inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-5 text-base font-semibold text-white shadow-[0_20px_50px_-15px_rgba(255,106,0,0.7)] transition-all hover:scale-[1.01] hover:shadow-[0_25px_60px_-15px_rgba(255,106,0,0.85)]">
              Solicitar información
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <AnimatePresence>
              {status === "success" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  <Check className="h-4 w-4" /> ¡Gracias! Te contactaremos en breve.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <LogoImage size="lg" withBackground />
              <div>
                <div className="font-display text-lg font-bold">Grupo Valdivia</div>
                <div className="text-xs uppercase tracking-widest text-white/60">Inmobiliaria</div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Terrenos con alta proyección de valorización en Huaral y Chancay. Inversión segura, respaldo legal y asesoría experta.
            </p>
            <div className="mt-5 flex gap-2">
              {[Facebook, Instagram, Youtube].map((I, k) => (
                <a key={k} href="#" aria-label="social"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:border-brand hover:bg-brand hover:text-white">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white/90">Enlaces</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              {NAV.map((n) => (
                <li key={n.href}><a href={n.href} className="transition-colors hover:text-brand">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white/90">Contacto</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand" /> +51 999 888 777</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-brand" /> ventas@grupovaldivia.pe</li>
              <li className="flex items-start gap-2"><MapPinned className="mt-0.5 h-4 w-4 text-brand" /> Av. Los Constructores 245, Huaral, Perú</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white/90">Ubicación</h4>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              <iframe title="mapa" src="https://www.google.com/maps?q=Huaral,+Peru&z=11&output=embed" className="h-40 w-full grayscale invert-[.9] contrast-125" loading="lazy" />
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <div>© {new Date().getFullYear()} Grupo Valdivia. Todos los derechos reservados.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand">Política de privacidad</a>
            <a href="#" className="hover:text-brand">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <a href="https://wa.me/51999888777" target="_blank" rel="noreferrer" aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl transition-transform hover:scale-110">
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50" />
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white" aria-hidden><path d="M20.52 3.48A11.9 11.9 0 0012.02 0C5.4 0 .04 5.36.04 11.98c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.62a11.98 11.98 0 005.82 1.48h.01c6.62 0 11.98-5.36 11.98-11.98a11.9 11.9 0 00-3.49-8.4zM12.03 21.3h-.01a9.3 9.3 0 01-4.74-1.3l-.34-.2-3.68.96.98-3.59-.22-.37a9.28 9.28 0 01-1.42-4.92c0-5.13 4.18-9.3 9.32-9.3 2.49 0 4.83.97 6.59 2.73a9.24 9.24 0 012.73 6.59c0 5.13-4.18 9.3-9.31 9.3zm5.38-6.97c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.67.15-.2.29-.77.96-.94 1.16-.17.2-.35.22-.64.07-.29-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.03-.17-.29-.02-.45.13-.6.13-.13.29-.35.44-.52.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.29-1.04 1.02-1.04 2.48s1.06 2.87 1.21 3.07c.15.2 2.1 3.2 5.09 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.74-.71 1.99-1.4.24-.69.24-1.28.17-1.4-.07-.12-.27-.2-.56-.34z"/></svg>
      </a>
      <AnimatePresence>
        {show && (
          <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Volver arriba"
            className="fixed bottom-24 right-6 z-40 grid h-11 w-11 place-items-center rounded-full bg-ink text-white shadow-xl transition-transform hover:scale-110 hover:bg-brand">
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

function Index() {
  useRevealOnScroll();
  return (
    <div className="min-h-screen bg-background text-ink">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Projects />
        <Benefits />
        <Gallery />
        <Location />
        <Testimonials />
        <Stats />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
