"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/* ─── Animated counter ──────────────────────────────────────────────────── */
function useCounter(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let t0: number | null = null;
    const step = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      setCount(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

/* ─── Intersection observer ─────────────────────────────────────────────── */
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ─── Data ──────────────────────────────────────────────────────────────── */
const NAV = [
  { href: "#home",      label: "Home" },
  { href: "#products",  label: "Products" },
  { href: "#vision",    label: "Vision" },
  { href: "#about",     label: "About" },
  { href: "#solutions", label: "Solutions" },
  { href: "#contact",   label: "Contact" },
];

const PRODUCTS = [
  {
    name: "LifeDiary",
    tag: "Android · Live",
    icon: "📔",
    iconBg: "from-violet-500 to-indigo-600",
    accent: "#8b5cf6",
    accentHex: "139,92,246",
    desc: "Your personal journal for reflection, growth and mindful living.",
    stars: "4.8",
    downloads: "10K+ Downloads",
    badge: "₹149 Lifetime Pro",
    badgeColor: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    status: null,
  },
  {
    name: "MergePDF",
    tag: "Android · Productivity",
    icon: "📄",
    iconBg: "from-cyan-500 to-blue-600",
    accent: "#06b6d4",
    accentHex: "6,182,212",
    desc: "Merge PDF files easily. 100% offline. Secure. Lightning fast.",
    stars: "4.7",
    downloads: "8K+ Downloads",
    badge: "Free · No Ads",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    status: null,
  },
  {
    name: "AI Notes",
    tag: "Coming Soon",
    icon: "🧠",
    iconBg: "from-fuchsia-500 to-pink-600",
    accent: "#d946ef",
    accentHex: "217,70,239",
    desc: "AI-powered notes that summarize, organize and amplify your ideas.",
    stars: null,
    downloads: null,
    badge: "Coming Soon",
    badgeColor: "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30",
    status: "coming_soon",
  },
  {
    name: "More Coming",
    tag: "In Progress",
    icon: "✦",
    iconBg: "from-amber-500 to-orange-600",
    accent: "#f59e0b",
    accentHex: "245,158,11",
    desc: "New intelligent tools are on the way to supercharge your day.",
    stars: null,
    downloads: null,
    badge: "In Progress",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    status: "in_progress",
  },
];

const PRINCIPLES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
    label: "AI-First",
    desc: "Intelligent features that actually make sense.",
    color: "text-violet-400",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    label: "Privacy First",
    desc: "Your data stays yours. Always.",
    color: "text-blue-400",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="21.17" y1="8" x2="12" y2="8"/><line x1="3.95" y1="6.06" x2="8.54" y2="14"/><line x1="10.88" y1="21.94" x2="15.46" y2="14"/>
      </svg>
    ),
    label: "Simplicity",
    desc: "Clean, minimal and easy to use.",
    color: "text-cyan-400",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
    label: "Performance",
    desc: "Fast, reliable and built to scale.",
    color: "text-amber-400",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    label: "Crafted with Care",
    desc: "Designed with passion, built with precision.",
    color: "text-rose-400",
  },
];

const STATS = [
  { value: 3,  suffix: "+",   label: "Apps Launched" },
  { value: 15, suffix: "K+",  label: "Total Downloads" },
  { value: 48, suffix: "",    label: "Avg Rating",   display: "4.8★" },
  { value: 99, suffix: ".6%", label: "Crash-Free Rate" },
];

const JOURNEY = [
  { year: "2022", text: "First app launched" },
  { year: "2023", text: "10K+ users milestone" },
  { year: "2024", text: "AI-powered future begins" },
  { year: "Beyond", text: "Building what's next" },
];

const SOLUTIONS = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="3"/>
      </svg>
    ),
    title: "AI Integrations",
    desc: "Smart solutions powered by cutting-edge AI.",
    gradient: "from-violet-500/20 to-indigo-500/10",
    border: "border-violet-500/20",
    glow: "violet",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    title: "Custom Apps",
    desc: "Scalable, secure and tailored to your needs.",
    gradient: "from-blue-500/20 to-cyan-500/10",
    border: "border-blue-500/20",
    glow: "blue",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
      </svg>
    ),
    title: "SaaS Solutions",
    desc: "End-to-end SaaS product development.",
    gradient: "from-cyan-500/20 to-teal-500/10",
    border: "border-cyan-500/20",
    glow: "cyan",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    title: "Productivity Systems",
    desc: "Tools and systems that streamline workflows.",
    gradient: "from-fuchsia-500/20 to-pink-500/10",
    border: "border-fuchsia-500/20",
    glow: "fuchsia",
  },
];

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function PrinceLabsLanding() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [ready, setReady]         = useState(false);
  const { ref: statsRef, inView } = useInView(0.3);

  useEffect(() => { const t = setTimeout(() => setReady(true), 80); return () => clearTimeout(t); }, []);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const c0 = useCounter(STATS[0].value, 1600, inView);
  const c1 = useCounter(STATS[1].value, 1800, inView);
  const c2 = useCounter(48,             1800, inView); // 4.8
  const c3 = useCounter(STATS[3].value, 1800, inView);
  const counters = [c0, c1, c2, c3];

  return (
    <div className="min-h-screen bg-[#04040a] text-white overflow-x-hidden" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>

      {/* ── Global keyframes ────────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;0,9..40,900&display=swap');

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes floatY {
          0%,100% { transform: translateY(0px);  }
          50%     { transform: translateY(-14px); }
        }
        @keyframes floatY2 {
          0%,100% { transform: translateY(-8px); }
          50%     { transform: translateY(8px);  }
        }
        @keyframes orb {
          0%,100% { opacity:.5; transform:scale(1);    }
          50%     { opacity:.8; transform:scale(1.06); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes ping2 {
          0%,100% { transform:scale(1);   opacity:.8; }
          50%     { transform:scale(1.5); opacity:0;  }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes badge-pop {
          from { opacity:0; transform:scale(.85) translateY(-4px); }
          to   { opacity:1; transform:scale(1)   translateY(0); }
        }
        @keyframes draw {
          from { stroke-dashoffset:400; }
          to   { stroke-dashoffset:0; }
        }
        @keyframes gradShift {
          0%,100% { background-position: 0% 50%; }
          50%     { background-position: 100% 50%; }
        }

        .fade-up { opacity:0; }
        .fade-up.go { animation: fadeUp .75s cubic-bezier(.16,1,.3,1) forwards; }

        .shimmer-text {
          background: linear-gradient(90deg,#818cf8 0%,#a78bfa 20%,#e879f9 40%,#a78bfa 60%,#818cf8 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 4s linear infinite;
        }
        .hero-ring {
          border-radius:50%;
          border:1px solid rgba(139,92,246,.15);
          animation: spin-slow 18s linear infinite;
        }
        .hero-ring-2 {
          border-radius:50%;
          border:1px solid rgba(6,182,212,.12);
          animation: spin-slow 25s linear infinite reverse;
        }
        .card-hover {
          transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
        }
        .card-hover:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 60px rgba(0,0,0,.45);
        }
        .product-card:hover .product-glow { opacity:1; }
        .product-glow { opacity:0; transition:opacity .4s; }
      `}</style>

      {/* ── Ambient background ──────────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div style={{ animation:"orb 8s ease-in-out infinite",    position:"absolute", top:"-10%",  left:"20%",  width:700, height:700, borderRadius:"50%", background:"radial-gradient(circle,rgba(99,102,241,.14),transparent 70%)", filter:"blur(60px)" }} />
        <div style={{ animation:"orb 10s ease-in-out infinite 2s", position:"absolute", top:"40%",  right:"-5%", width:550, height:550, borderRadius:"50%", background:"radial-gradient(circle,rgba(139,92,246,.12),transparent 70%)", filter:"blur(60px)" }} />
        <div style={{ animation:"orb 12s ease-in-out infinite 4s", position:"absolute", bottom:"-5%",left:"-5%",  width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle,rgba(217,70,239,.08),transparent 70%)", filter:"blur(60px)" }} />
        <div style={{ animation:"orb 9s  ease-in-out infinite 1s", position:"absolute", top:"60%",  left:"35%",  width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(6,182,212,.07),transparent 70%)",  filter:"blur(50px)" }} />
        {/* Grid */}
        <div style={{ position:"absolute", inset:0, opacity:.025, backgroundImage:"linear-gradient(rgba(255,255,255,.7) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.7) 1px,transparent 1px)", backgroundSize:"52px 52px" }} />
        {/* Noise */}
        <div style={{ position:"absolute", inset:0, opacity:.025, mixBlendMode:"overlay",
          backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize:"128px 128px" }} />
      </div>

      {/* ── NAVBAR ──────────────────────────────────────────────────────── */}
{/* ── PREMIUM FLOATING NAVBAR ───────────────────────────────────── */}
<header className="fixed top-5 inset-x-0 z-50 px-4 md:px-6">
  <div
    className={`max-w-6xl mx-auto transition-all duration-500 ${
      scrolled
        ? "bg-[#070710]/80 border-white/[0.08] shadow-[0_10px_50px_rgba(0,0,0,0.45)]"
        : "bg-[#070710]/55 border-white/[0.06]"
    } backdrop-blur-2xl border rounded-2xl`}
  >
    <div className="h-[72px] px-5 md:px-7 flex items-center justify-between">

      {/* LOGO */}
      <a
        href="#home"
        className="flex items-center gap-3 group relative"
      >
        <div className="relative w-10 h-10 rounded-2xl overflow-hidden">
          {/* glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500 via-indigo-500 to-fuchsia-500" />

          {/* inner shine */}
          <div className="absolute inset-[1px] rounded-2xl bg-black/20 backdrop-blur-sm" />

          {/* icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* outer glow */}
          <div className="absolute -inset-2 bg-violet-500/30 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        <div className="flex flex-col">
          <span className="text-[16px] font-bold tracking-[-0.02em] text-white">
            PrinceLabs
          </span>
          <span className="text-[10px] text-white/35 tracking-[0.18em] uppercase">
            AI Product Studio
          </span>
        </div>
      </a>

      {/* DESKTOP NAV */}
      <nav className="hidden lg:flex items-center gap-8">
        {NAV.map(({ href, label }, i) => (
          <a
            key={href}
            href={href}
            className={`group relative text-[14px] font-medium tracking-[0.02em] transition-all duration-300 ${
              i === 0
                ? "text-white"
                : "text-white/55 hover:text-white"
            }`}
          >
            {label}

            {/* hover line */}
            <span className="absolute left-0 -bottom-2 h-px w-0 bg-gradient-to-r from-violet-400 to-fuchsia-400 transition-all duration-300 group-hover:w-full" />

            {/* active dot */}
            {i === 0 && (
              <span className="absolute left-1/2 -bottom-[9px] h-1 w-1 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />
            )}
          </a>
        ))}
      </nav>

      {/* RIGHT CTA */}
      <div className="hidden lg:flex items-center gap-3">

        {/* ghost button */}
        <a
          href="#contact"
          className="h-11 px-5 rounded-xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] text-[13px] font-medium text-white/70 hover:text-white transition-all duration-300 inline-flex items-center justify-center"
        >
          Contact
        </a>

        {/* main button */}
        <a
          href="#products"
          className="group relative h-11 px-6 rounded-xl overflow-hidden inline-flex items-center justify-center text-[13px] font-semibold text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        >
          {/* gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />

          {/* glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-violet-500/50" />

          {/* shine */}
          <div className="absolute inset-0 opacity-40 bg-[linear-gradient(120deg,transparent_20%,rgba(255,255,255,0.35)_50%,transparent_80%)] bg-[length:200%_100%] group-hover:animate-[shimmer_2s_linear_infinite]" />

          <span className="relative z-10 flex items-center gap-2">
            Get in Touch

            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>
      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        className="lg:hidden relative w-11 h-11 rounded-xl border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-white/70 hover:text-white hover:bg-white/[0.06] transition-all duration-300"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Menu"
      >
        <div className="relative w-5 h-5">
          <span
            className={`absolute left-0 top-1 block h-px w-5 bg-current transition-all duration-300 ${
              menuOpen ? "rotate-45 top-2.5" : ""
            }`}
          />
          <span
            className={`absolute left-0 top-2.5 block h-px w-5 bg-current transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`absolute left-0 top-4 block h-px w-5 bg-current transition-all duration-300 ${
              menuOpen ? "-rotate-45 top-2.5" : ""
            }`}
          />
        </div>
      </button>
    </div>

    {/* MOBILE MENU */}
    <div
      className={`lg:hidden overflow-hidden transition-all duration-500 ${
        menuOpen
          ? "max-h-[500px] opacity-100"
          : "max-h-0 opacity-0"
      }`}
    >
      <div className="px-5 pb-5 pt-2 border-t border-white/[0.06]">
        <div className="flex flex-col gap-2">
          {NAV.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3 text-[14px] font-medium text-white/60 hover:text-white hover:bg-white/[0.04] transition-all duration-300"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-3">
          <a
            href="#contact"
            className="h-11 rounded-xl border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-[13px] font-medium text-white/75"
          >
            Contact
          </a>

          <a
            href="#products"
            className="h-11 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 flex items-center justify-center text-[13px] font-semibold text-white shadow-[0_8px_30px_rgba(139,92,246,0.35)]"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  </div>
</header>

{/* ═══════════════════════════════════════════════════════════════
    FINAL PREMIUM HERO
═══════════════════════════════════════════════════════════════ */}

<section
  id="home"
  className="
    relative
    min-h-screen
    overflow-hidden
    pt-[140px]
    pb-24
    px-5
    md:px-8
  "
>

  {/* BACKGROUND */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">

    {/* main glow */}
    <div className="absolute top-[8%] right-[8%] w-[850px] h-[850px] rounded-full bg-violet-600/20 blur-[160px]" />

    {/* secondary glow */}
    <div className="absolute bottom-[-10%] left-[25%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

    {/* vignette */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.75)_100%)]" />

    {/* grid */}
    <div
      className="absolute inset-0 opacity-[0.012]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
        `,
        backgroundSize: "52px 52px",
        maskImage:
          "radial-gradient(circle at center, white, transparent 90%)",
      }}
    />
  </div>

  {/* CONTENT */}
  <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-center">

    {/* LEFT */}
    <div className="max-w-[620px]">

      {/* BADGE */}
      <div className="
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        border-violet-500/20
        bg-violet-500/[0.06]
        backdrop-blur-xl
        px-5
        py-2
        mb-8
      ">
        <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />

        <span className="
          text-[11px]
          tracking-[0.16em]
          uppercase
          font-semibold
          text-violet-200
        ">
          AI-Powered Productivity Company
        </span>
      </div>

      {/* HEADING */}
      <h1
        className="
          font-black
          leading-[0.92]
          tracking-[-0.06em]
        "
        style={{
          fontSize: "clamp(4rem,7vw,7rem)",
        }}
      >
        <span className="block text-white">
          AI-powered
        </span>

        <span className="block text-white">
          tools for
        </span>

        <span className="
          block
          bg-gradient-to-r
          from-violet-400
          via-fuchsia-400
          to-cyan-400
          bg-clip-text
          text-transparent
        ">
          productivity.
        </span>
      </h1>

      {/* DESC */}
      <p className="
        mt-7
        text-[15px]
        leading-[1.9]
        text-white/40
        max-w-[540px]
      ">
        PrinceLabs builds intelligent apps, digital products,
        and AI-powered experiences designed to simplify
        modern workflows and elevate productivity.
      </p>

      {/* BUTTONS */}
      <div className="mt-9 flex flex-wrap items-center gap-4">

        {/* PRIMARY */}
        <a
          href="#products"
          className="
            group
            relative
            h-[54px]
            px-7
            rounded-2xl
            overflow-hidden
            inline-flex
            items-center
            justify-center
            text-[14px]
            font-semibold
            text-white
            transition-all
            duration-300
            hover:scale-[1.02]
          "
        >

          {/* gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />

          {/* glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-violet-500/50" />

          <span className="relative z-10 flex items-center gap-3">
            Explore Products

            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path
                d="M2 7.5h11M9 3l4 4.5-4 4.5"
                stroke="white"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>

        {/* SECONDARY */}
        <a
          href="#solutions"
          className="
            h-[54px]
            px-7
            rounded-2xl
            border
            border-white/[0.08]
            bg-white/[0.03]
            hover:bg-white/[0.06]
            transition-all
            duration-300
            inline-flex
            items-center
            gap-3
            text-[14px]
            font-medium
            text-white/75
            hover:text-white
          "
        >
          Join Ecosystem

          <div className="
            w-7
            h-7
            rounded-full
            border
            border-white/10
            bg-white/[0.04]
            flex
            items-center
            justify-center
          ">
            →
          </div>
        </a>
      </div>

      {/* SOCIAL */}
      <div className="mt-10 flex items-center gap-5">

        {/* avatars */}
        <div className="flex -space-x-3">
          {[
            "from-violet-500 to-fuchsia-500",
            "from-cyan-500 to-blue-500",
            "from-pink-500 to-rose-500",
            "from-amber-500 to-orange-500",
          ].map((g, i) => (
            <div
              key={i}
              className={`
                w-10
                h-10
                rounded-full
                border-2
                border-[#04040a]
                bg-gradient-to-br
                ${g}
              `}
            />
          ))}
        </div>

        {/* rating */}
        <div>
          <div className="flex items-center gap-2">

            <div className="flex text-fuchsia-400 text-[16px]">
              ★★★★★
            </div>

            <span className="text-[14px] font-semibold text-white">
              Trusted by 5,000+ users
            </span>
          </div>

          <p className="text-[12px] text-white/35 mt-1">
            across the globe
          </p>
        </div>
      </div>
    </div>

    {/* RIGHT VISUAL */}
    <div className="
      relative
      hidden
      lg:flex
      items-center
      justify-center
      h-[760px]
    ">

      {/* CENTER GLOW */}
      <div className="
        absolute
        inset-0
        flex
        items-center
        justify-center
      ">
        <div className="
          w-[700px]
          h-[700px]
          rounded-full
          bg-violet-500/20
          blur-[140px]
        " />
      </div>

      {/* ORBITS */}
      <div className="
        absolute
        w-[620px]
        h-[620px]
        rounded-full
        border
        border-violet-500/10
      " />

      <div className="
        absolute
        w-[520px]
        h-[520px]
        rounded-full
        border
        border-cyan-400/10
      " />

      {/* PLATFORM GLOW */}
      <div className="
        absolute
        bottom-[14%]
        left-1/2
        -translate-x-1/2
        w-[440px]
        h-[120px]
        rounded-full
        bg-violet-500/30
        blur-[80px]
      " />

      {/* IMAGE */}
      <div className="
        relative
        z-20
        flex
        items-center
        justify-center
      ">

        {/* image glow */}
        <div className="
          absolute
          inset-0
          scale-[1.08]
          bg-violet-500/20
          blur-[70px]
        " />

        <img
          src="/hero-mockup-1.png"
          alt="PrinceLabs Apps"
          className="
            relative
            z-10
            w-[1000px]
            object-contain
            drop-shadow-[0_60px_100px_rgba(0,0,0,0.9)]
          "
        />
      </div>

      {/* FLOATING CUBE */}
      <div className="
        absolute
        top-[18%]
        left-[8%]
        rotate-[-12deg]
        animate-[floatY_7s_ease-in-out_infinite]
      ">

        <div className="
          w-[84px]
          h-[84px]
          rounded-[24px]
          border
          border-violet-400/20
          bg-gradient-to-br
          from-violet-500/30
          to-indigo-500/10
          backdrop-blur-2xl
          shadow-[0_0_50px_rgba(139,92,246,0.35)]
          flex
          items-center
          justify-center
        ">

          <span className="
            text-[42px]
            font-black
            bg-gradient-to-br
            from-violet-100
            to-cyan-100
            bg-clip-text
            text-transparent
          ">
            AI
          </span>
        </div>
      </div>

      {/* FLOATING STAR */}
      <div className="
        absolute
        top-[10%]
        right-[18%]
        rotate-[14deg]
        animate-[floatY2_8s_ease-in-out_infinite]
      ">

        <div className="
          w-[66px]
          h-[66px]
          rounded-[22px]
          border
          border-fuchsia-400/20
          bg-gradient-to-br
          from-fuchsia-500/30
          to-violet-500/10
          backdrop-blur-2xl
          shadow-[0_0_40px_rgba(217,70,239,0.35)]
          flex
          items-center
          justify-center
        ">
          <span className="text-[28px] text-white">
            ✦
          </span>
        </div>
      </div>

      {/* AI BADGE */}
      <div className="
        absolute
        top-[28%]
        right-[2%]
        z-30
      ">

        <div className="
          flex
          items-center
          gap-2
          rounded-full
          border
          border-cyan-500/20
          bg-[#070710]/70
          backdrop-blur-xl
          px-4
          py-2
        ">

          <div className="
            w-2
            h-2
            rounded-full
            bg-cyan-400
            animate-pulse
          " />

          <span className="
            text-[11px]
            font-semibold
            text-cyan-300
          ">
            AI Powered
          </span>
        </div>
      </div>

      {/* LIVE BADGE */}
      <div className="
        absolute
        bottom-[12%]
        left-[16%]
        z-30
      ">

        <div className="
          flex
          items-center
          gap-2
          rounded-full
          border
          border-emerald-500/20
          bg-[#070710]/70
          backdrop-blur-xl
          px-4
          py-2
        ">

          <div className="
            w-2
            h-2
            rounded-full
            bg-emerald-400
            animate-pulse
          " />

          <span className="
            text-[11px]
            font-semibold
            text-emerald-300
          ">
            Play Store · Live
          </span>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* ══════════════════════════════════════════════════════════════════
          PRODUCTS
      ══════════════════════════════════════════════════════════════════ */}
      <section id="products" className="relative z-10 py-28 px-6 xl:px-10 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <span className="text-[11px] uppercase tracking-[0.3em] text-violet-400 font-semibold">Our Products</span>
              <h2 className="mt-3 font-black leading-tight" style={{ fontSize:"clamp(2rem,4vw,3rem)" }}>
                Built for productivity.<br/>Designed for you.
              </h2>
            </div>
            <a href="#" className="text-[13px] text-white/40 hover:text-white transition flex items-center gap-1.5 font-medium">
              View all products
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTS.map((p, i) => (
              <div key={p.name}
                className="product-card card-hover relative rounded-3xl border border-white/[0.07] bg-white/[0.025] overflow-hidden cursor-pointer"
                style={{ animationDelay:`${i*80}ms` }}>
                {/* Glow on hover */}
                <div className="product-glow absolute inset-0 pointer-events-none rounded-3xl"
                  style={{ background:`radial-gradient(circle at 50% 0%,rgba(${p.accentHex},.18),transparent 70%)` }} />

                <div className="relative p-6">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 shadow-lg"
                    style={{ background:`linear-gradient(135deg,${p.accent}33,${p.accent}18)`, border:`1px solid ${p.accent}30`, boxShadow:`0 8px 24px ${p.accent}22` }}>
                    {p.icon}
                  </div>

                  <h3 className="text-[15px] font-bold mb-2">{p.name}</h3>
                  <p className="text-[12px] text-white/40 leading-relaxed mb-5">{p.desc}</p>

                  {/* Stars / downloads */}
                  {p.stars && (
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center gap-1">
                        <span className="text-amber-400 text-[11px]">★</span>
                        <span className="text-[12px] font-semibold text-white/80">{p.stars}</span>
                      </div>
                      <span className="text-[10px] text-white/25">{p.downloads}</span>
                    </div>
                  )}

                  {/* Badge */}
                  <div className={`inline-flex px-3 py-1 rounded-full text-[10px] font-semibold border ${p.badgeColor}`}>
                    {p.status === "coming_soon" && <span className="mr-1">⚡</span>}
                    {p.badge}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          WHY PRINCELABS
      ══════════════════════════════════════════════════════════════════ */}
      <section id="vision" className="relative z-10 py-28 px-6 xl:px-10 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-14 items-start">
            <div className="lg:w-72 flex-shrink-0">
              <span className="text-[11px] uppercase tracking-[0.3em] text-cyan-400 font-semibold">Why PrinceLabs</span>
              <h2 className="mt-3 font-black leading-tight" style={{ fontSize:"clamp(1.8rem,3vw,2.6rem)" }}>
                Our principles guide everything we build.
              </h2>
            </div>
            <div className="flex-1 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
              {PRINCIPLES.map((pr) => (
                <div key={pr.label} className="card-hover rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 flex flex-col gap-3">
                  <div className={pr.color}>{pr.icon}</div>
                  <div>
                    <p className="text-[13px] font-bold mb-1">{pr.label}</p>
                    <p className="text-[11px] text-white/35 leading-relaxed">{pr.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          FOUNDER + STATS
      ══════════════════════════════════════════════════════════════════ */}
      <section id="about" className="relative z-10 py-28 px-6 xl:px-10 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1fr_1fr] gap-10 items-start">

          {/* Founder visual */}
          <div className="relative rounded-3xl overflow-hidden"
            style={{ background:"linear-gradient(135deg,#0d0720,#090514,#04040a)", border:"1px solid rgba(139,92,246,.15)", minHeight:360 }}>
            {/* Purple ambient */}
            <div className="absolute inset-0 pointer-events-none">
              <div style={{ position:"absolute", top:"-20%", left:"-20%", width:"140%", height:"140%",
                background:"radial-gradient(ellipse at 30% 30%,rgba(139,92,246,.15),transparent 65%)" }} />
            </div>
            {/* Journey timeline */}
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/[0.08] bg-black/30 backdrop-blur-sm p-4">
              <p className="text-[11px] font-bold text-white/60 mb-3 uppercase tracking-widest">The Journey</p>
              <div className="space-y-2">
                {JOURNEY.map((j) => (
                  <div key={j.year} className="flex items-center gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-400 flex-shrink-0"/>
                    <span className="text-[10px] font-semibold text-violet-300 w-12">{j.year}</span>
                    <span className="text-[10px] text-white/40">{j.text}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Decorative glow person silhouette */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center justify-center" style={{ width:120, height:140 }}>
              <div style={{ width:50, height:50, borderRadius:"50%", background:"radial-gradient(circle,rgba(139,92,246,.7),rgba(99,102,241,.3))", filter:"blur(12px)", marginBottom:8 }} />
              <div style={{ position:"absolute", top:0, width:40, height:40, borderRadius:"50%", background:"linear-gradient(135deg,#8b5cf6,#6366f1)", opacity:.6 }} />
            </div>
          </div>

          {/* About founder text */}
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-violet-400 font-semibold">About the Founder</span>
            <h2 className="mt-4 font-black leading-[1.15]" style={{ fontSize:"clamp(1.7rem,2.8vw,2.4rem)" }}>
              Built independently with obsession for simplicity and{" "}
              <span className="shimmer-text">intelligent</span>{" "}software.
            </h2>
            <p className="mt-5 text-[13px] text-white/45 leading-[1.85]">
              PrinceLabs is a one-person mission to build software that genuinely helps people think better, work smarter and live simpler.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-sm font-black">P</div>
              <div>
                <p className="text-[14px] font-bold" style={{ fontFamily:"Georgia, serif", fontStyle:"italic" }}>Prince</p>
                <p className="text-[11px] text-white/35">Founder, PrinceLabs</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-amber-400 font-semibold">By the Numbers</span>
            <div ref={statsRef} className="mt-4 grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <div key={s.label} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <p className="text-3xl font-black leading-none"
                    style={{ background:"linear-gradient(135deg,#818cf8,#c084fc)", WebkitBackgroundClip:"text", backgroundClip:"text", WebkitTextFillColor:"transparent" }}>
                    {i === 2
                      ? `${(counters[2]/10).toFixed(1)}★`
                      : `${counters[i]}${s.suffix}`}
                  </p>
                  <p className="mt-2 text-[11px] text-white/35">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SOLUTIONS
      ══════════════════════════════════════════════════════════════════ */}
      <section id="solutions" className="relative z-10 py-28 px-6 xl:px-10 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-14 items-start">
            <div className="lg:w-72 flex-shrink-0">
              <span className="text-[11px] uppercase tracking-[0.3em] text-fuchsia-400 font-semibold">Custom Solutions</span>
              <h2 className="mt-3 font-black leading-tight" style={{ fontSize:"clamp(1.8rem,3vw,2.6rem)" }}>
                We also partner with startups &amp; businesses.
              </h2>
              <p className="mt-4 text-[13px] text-white/40 leading-relaxed">
                From AI integrations to scalable applications, PrinceLabs helps startups and businesses build modern digital solutions.
              </p>
              <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] transition px-5 py-2.5 rounded-xl text-white/70 hover:text-white">
                Work With Us
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            </div>

            <div className="flex-1 grid sm:grid-cols-2 gap-5">
              {SOLUTIONS.map((s) => (
                <div key={s.title} className={`card-hover rounded-3xl border ${s.border} bg-gradient-to-br ${s.gradient} p-6 flex gap-4`}>
                  <div className="w-12 h-12 rounded-2xl border border-white/[0.08] bg-white/[0.04] flex items-center justify-center flex-shrink-0 text-white/60">
                    {s.icon}
                  </div>
                  <div>
                    <h3 className="text-[15px] font-bold mb-2">{s.title}</h3>
                    <p className="text-[12px] text-white/40 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          VISION BANNER
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-28 px-6 xl:px-10 border-t border-white/[0.05] overflow-hidden">
        {/* Large bg glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div style={{ position:"absolute", bottom:"-20%", left:"50%", transform:"translateX(-50%)", width:900, height:500, borderRadius:"50%", background:"radial-gradient(ellipse,rgba(99,102,241,.12),transparent 70%)", filter:"blur(60px)" }} />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1fr] gap-14 items-center">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-blue-400 font-semibold">Our Vision</span>
            <h2 className="mt-4 font-black leading-tight" style={{ fontSize:"clamp(2rem,4vw,3.2rem)" }}>
              We are building the future of{" "}
              <span className="shimmer-text">intelligent productivity.</span>
            </h2>
            <p className="mt-5 text-[13px] text-white/40 leading-[1.85] max-w-md">
              A world where technology understands you, simplifies your life and amplifies your potential.
            </p>
          </div>

          {/* Decorative illustration */}
          <div className="relative flex items-center justify-center" style={{ minHeight:280 }}>
            <div style={{ position:"absolute", width:280, height:280, borderRadius:"50%", background:"radial-gradient(circle,rgba(99,102,241,.15),transparent 70%)", animation:"orb 6s ease-in-out infinite" }} />
            {/* Orbit rings */}
            <div style={{ position:"absolute", width:260, height:260, borderRadius:"50%", border:"1px solid rgba(139,92,246,.15)", animation:"spin-slow 20s linear infinite" }}>
              <div style={{ position:"absolute", top:-5, left:"50%", transform:"translateX(-50%)", width:10, height:10, borderRadius:"50%", background:"rgba(139,92,246,.8)", boxShadow:"0 0 16px rgba(139,92,246,.8)" }}/>
            </div>
            <div style={{ position:"absolute", width:190, height:190, borderRadius:"50%", border:"1px solid rgba(6,182,212,.12)", animation:"spin-slow 14s linear infinite reverse" }}>
              <div style={{ position:"absolute", top:-4, left:"50%", transform:"translateX(-50%)", width:8, height:8, borderRadius:"50%", background:"rgba(6,182,212,.8)", boxShadow:"0 0 12px rgba(6,182,212,.8)" }}/>
            </div>
            {/* Center orb */}
            <div style={{ position:"relative", zIndex:1, width:80, height:80, borderRadius:"50%", background:"linear-gradient(135deg,#6366f1,#8b5cf6,#a855f7)", boxShadow:"0 0 60px rgba(99,102,241,.5)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:30 }}>
              🌍
            </div>
            {/* Floating icons */}
            {[
              { emoji:"💡", x:-120, y:-80, delay:"0s" },
              { emoji:"🤖", x:110,  y:-60, delay:"1s" },
              { emoji:"📱", x:-100, y: 80, delay:"2s" },
              { emoji:"⚡", x: 100, y: 70, delay:"1.5s" },
            ].map((ic, i) => (
              <div key={i} style={{ position:"absolute", left:`calc(50% + ${ic.x}px)`, top:`calc(50% + ${ic.y}px)`, transform:"translate(-50%,-50%)", animation:`floatY 4s ease-in-out infinite`, animationDelay:ic.delay, zIndex:2 }}>
                <div style={{ width:44, height:44, borderRadius:14, border:"1px solid rgba(255,255,255,.1)", background:"rgba(255,255,255,.04)", backdropFilter:"blur(8px)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>
                  {ic.emoji}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          CONTACT / CTA
      ══════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="relative z-10 py-28 px-6 xl:px-10 border-t border-white/[0.05]">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-white/[0.08]">
            <div className="absolute inset-0" style={{ background:"linear-gradient(135deg,rgba(99,102,241,.18),rgba(139,92,246,.12),rgba(217,70,239,.07))" }}/>
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full" style={{ background:"radial-gradient(circle,rgba(139,92,246,.2),transparent 70%)", filter:"blur(40px)" }}/>
            <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full" style={{ background:"radial-gradient(circle,rgba(99,102,241,.15),transparent 70%)", filter:"blur(40px)" }}/>

            <div className="relative p-12 md:p-16 text-center">
              <span className="text-[11px] uppercase tracking-[0.3em] text-violet-400 font-semibold">Get In Touch</span>
              <h2 className="mt-4 font-black leading-tight" style={{ fontSize:"clamp(2rem,4vw,3.5rem)" }}>
                Have an idea?<br/>Let&apos;s build it.
              </h2>
              <p className="mt-5 text-[13px] text-white/45 max-w-md mx-auto leading-relaxed">
                Whether you want to collaborate, have a product idea, or just want to say hi — we&apos;d love to hear from you.
              </p>

              <a href="mailto:hello@princelabs.in"
                className="inline-flex items-center gap-3 mt-9 rounded-2xl bg-white text-[#04040a] px-8 py-4 font-bold text-[14px] hover:scale-[1.02] transition-transform"
                style={{ boxShadow:"0 8px 40px rgba(255,255,255,.15)" }}>
                hello@princelabs.in
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8h12M10 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>

              <div className="mt-10 flex items-center justify-center gap-8 flex-wrap">
                {[
                  { label:"Twitter",   path:"M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" },
                  { label:"Instagram", path:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" },
                  { label:"YouTube",   path:"M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" },
                  { label:"GitHub",    path:"M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" },
                ].map((s) => (
                  <a key={s.label} href="#" className="text-white/25 hover:text-white/70 transition flex items-center gap-2 text-[12px]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={s.path}/></svg>
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════════════════════════ */}
      <footer className="relative z-10 border-t border-white/[0.05] px-6 xl:px-10 py-14">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-12">
            {/* Brand */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span className="font-bold text-[15px]">PrinceLabs</span>
              </div>
              <p className="text-[11px] text-white/30 leading-relaxed">AI-powered productivity &amp; digital products company.</p>
              <div className="flex gap-3 mt-5">
                {["tw","ig","yt","gh"].map((ic) => (
                  <a key={ic} href="#" className="w-8 h-8 rounded-lg border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.08] transition flex items-center justify-center text-white/30 hover:text-white text-[11px] font-bold">{ic}</a>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              { title:"Company", links:["About","Blog","Careers","Contact"] },
              { title:"Products", links:["LifeDiary","MergePDF","AI Notes","More Coming"] },
              { title:"Resources", links:["Help Center","Privacy Policy","Terms of Service","Updates"] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-[11px] font-bold text-white/60 uppercase tracking-widest mb-4">{col.title}</p>
                <div className="space-y-2.5">
                  {col.links.map((l) => (
                    <a key={l} href="#" className="block text-[12px] text-white/30 hover:text-white/70 transition">{l}</a>
                  ))}
                </div>
              </div>
            ))}

            {/* Newsletter */}
            <div>
              <p className="text-[11px] font-bold text-white/60 uppercase tracking-widest mb-4">Stay in the loop</p>
              <p className="text-[11px] text-white/30 leading-relaxed mb-4">Get updates on new products and exciting features.</p>
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1 pl-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent text-[11px] text-white/60 placeholder-white/20 outline-none min-w-0"
                />
                <button className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-white"
                  style={{ background:"linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M1 6.5h11M7 2.5l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-white/20">© {new Date().getFullYear()} PrinceLabs. All rights reserved.</p>
            <p className="text-[11px] text-white/20 flex items-center gap-1">
              Made with <span className="text-rose-400">♥</span> by PrinceLabs
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}