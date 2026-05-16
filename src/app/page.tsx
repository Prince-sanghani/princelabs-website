"use client";

import { useEffect, useRef, useState } from "react";

// ─── Animated counter hook ───────────────────────────────────────────────────
function useCounter(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

// ─── Intersection observer hook ──────────────────────────────────────────────
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Data ────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#products", label: "Products" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

const SERVICES = [
  {
    icon: "📱",
    title: "Android Development",
    desc: "Native-quality Android apps built with Kotlin & Jetpack Compose, optimized for performance, battery, and real-world users.",
  },
  {
    icon: "🤖",
    title: "AI Integrations",
    desc: "Embed LLMs, computer vision, and intelligent automation directly into your product — no fluff, just working AI.",
  },
  {
    icon: "🌐",
    title: "Web Development",
    desc: "Full-stack web apps with Next.js & TailwindCSS — fast, accessible, and built to scale from day one.",
  },
  {
    icon: "✦",
    title: "UI/UX Design",
    desc: "Design systems and interfaces that feel effortless. Every pixel earns its place. Every interaction considered.",
  },
  {
    icon: "⚡",
    title: "Productivity Tools",
    desc: "Apps and utilities that remove friction from everyday workflows — for individuals and growing teams.",
  },
  {
    icon: "☁️",
    title: "SaaS Development",
    desc: "End-to-end SaaS architecture — from auth and billing to multi-tenancy and cloud infra that doesn't break under load.",
  },
];

const PRODUCTS = [
  {
    name: "LifeDiary",
    tag: "Android · Live on Play Store",
    color: "from-violet-500 to-indigo-500",
    glow: "rgba(139,92,246,0.3)",
    desc: "A beautifully minimal digital journal that helps you capture thoughts, reflect on your day, and build a lifelong habit of self-awareness.",
    features: ["Daily mood tracking", "Private & encrypted", "AI-powered insights", "Pro lifetime unlock"],
    badge: "₹149 Lifetime Pro",
  },
  {
    name: "MergePDF",
    tag: "Android · Productivity",
    color: "from-cyan-500 to-blue-500",
    glow: "rgba(6,182,212,0.3)",
    desc: "Fast, offline PDF merging that just works. No uploads, no accounts, no data leaving your device. Built for people who value speed and privacy.",
    features: ["100% offline", "Batch merge", "Reorder pages", "No watermarks"],
    badge: "Free · No Ads",
  },
  {
    name: "AI Notes",
    tag: "Coming Soon",
    color: "from-fuchsia-500 to-pink-500",
    glow: "rgba(217,70,239,0.3)",
    desc: "An AI-powered note companion that summarizes, organizes, and surfaces your ideas when you need them most. Built for students and knowledge workers.",
    features: ["Smart summarization", "Auto-tagging", "Voice to text", "Cross-device sync"],
    badge: "In Development",
  },
];

const STATS = [
  { value: 3, suffix: "+", label: "Apps Shipped" },
  { value: 5, suffix: "K+", label: "Downloads" },
  { value: 99, suffix: "%", label: "Crash-Free Rate" },
  { value: 4, suffix: ".8★", label: "Avg. Rating" },
];

const TECH = [
  { name: "Kotlin", color: "bg-violet-500/10 border-violet-500/20 text-violet-300" },
  { name: "Jetpack Compose", color: "bg-indigo-500/10 border-indigo-500/20 text-indigo-300" },
  { name: "Firebase", color: "bg-amber-500/10 border-amber-500/20 text-amber-300" },
  { name: "Next.js", color: "bg-white/5 border-white/10 text-white/80" },
  { name: "TailwindCSS", color: "bg-cyan-500/10 border-cyan-500/20 text-cyan-300" },
  { name: "Ionic + Angular", color: "bg-blue-500/10 border-blue-500/20 text-blue-300" },
  { name: "Capacitor", color: "bg-teal-500/10 border-teal-500/20 text-teal-300" },
  { name: "AI APIs", color: "bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-300" },
  { name: "RevenueCat", color: "bg-green-500/10 border-green-500/20 text-green-300" },
  { name: "AdMob", color: "bg-red-500/10 border-red-500/20 text-red-300" },
  { name: "Cloud Infra", color: "bg-purple-500/10 border-purple-500/20 text-purple-300" },
  { name: "TypeScript", color: "bg-sky-500/10 border-sky-500/20 text-sky-300" },
];

const PROCESS = [
  {
    step: "01",
    title: "Idea",
    desc: "We start with the problem, not the solution. Research, user interviews, and market gaps inform what gets built.",
    icon: "💡",
  },
  {
    step: "02",
    title: "Design",
    desc: "High-fidelity prototypes before a line of code. Every flow, edge case, and interaction mapped in detail.",
    icon: "✦",
  },
  {
    step: "03",
    title: "Development",
    desc: "Clean architecture, tested code, performance-first engineering. No hacks, no shortcuts.",
    icon: "⚙️",
  },
  {
    step: "04",
    title: "Launch",
    desc: "Phased rollout with crash monitoring, analytics, and real-user feedback loops from day one.",
    icon: "🚀",
  },
  {
    step: "05",
    title: "Optimization",
    desc: "Post-launch is where real products are made. Continuous iteration based on data, not assumptions.",
    icon: "📈",
  },
];

const VISION_QUOTES = [
  "We don't build features. We build solutions that happen to have features.",
  "Simplicity is the hardest thing to achieve — and the only thing users actually want.",
  "Every product we ship is a bet on a better digital future.",
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function PrinceLabsLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeQuote, setActiveQuote] = useState(0);
  const [heroReady, setHeroReady] = useState(false);
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const { ref: statsRef, inView: statsVisible } = useInView(0.3);

  // Hero entrance + terminal typewriter
  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const lines = [
      "$ npx create-princelabs-app",
      "✦ Initializing PrinceLabs stack...",
      "✓ Ionic + Angular + Capacitor 8",
      "✓ RevenueCat billing connected",
      "✓ AdMob integrated",
      "✓ Firebase backend ready",
      "✓ AI layer configured",
      "",
      "▶ Launching LifeDiary v1.0.4...",
      "✓ Build successful · 0 errors",
      "✓ Deployed to Play Store",
      "$ _",
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i < lines.length) {
        const line = lines[i];
        if (line !== undefined) setTerminalLines((prev) => [...prev, line]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 280);
    return () => clearInterval(interval);
  }, []);

  // Navbar scroll effect
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Rotating quotes
  useEffect(() => {
    const t = setInterval(() => setActiveQuote((q) => (q + 1) % VISION_QUOTES.length), 4000);
    return () => clearInterval(t);
  }, []);

  const c1 = useCounter(STATS[0].value, 1800, statsVisible);
  const c2 = useCounter(STATS[1].value, 1800, statsVisible);
  const c3 = useCounter(STATS[2].value, 1800, statsVisible);
  const c4 = useCounter(48, 1800, statsVisible); // 4.8 → shown as "4.8★"
  const counters = [c1, c2, c3, c4];

  return (
    <div className="min-h-screen bg-[#060608] text-white overflow-hidden font-sans">

      {/* ── Global ambient background ── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Primary glow orbs */}
        <div className="absolute -top-32 left-1/4 w-[700px] h-[700px] rounded-full bg-indigo-600/[0.12] blur-[140px]" />
        <div className="absolute top-1/2 -right-32 w-[550px] h-[550px] rounded-full bg-violet-600/[0.12] blur-[120px]" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-fuchsia-700/[0.08] blur-[120px]" />
        {/* Secondary accent orbs */}
        <div className="absolute top-1/4 left-1/2 w-[300px] h-[300px] rounded-full bg-cyan-600/[0.06] blur-[90px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] rounded-full bg-purple-500/[0.07] blur-[80px]" />
        {/* Fine grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Dot accent grid */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            backgroundPosition: "24px 24px",
          }}
        />
        {/* Noise grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "128px 128px",
          }}
        />
        {/* Radial vignette */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, transparent 40%, rgba(6,6,8,0.6) 100%)" }} />
      </div>

      {/* ── NAVBAR ─────────────────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#060608]/80 backdrop-blur-xl border-b border-white/[0.06] py-4"
            : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-sm font-black shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow">
              P
            </div>
            <span className="text-lg font-bold tracking-tight">PrinceLabs</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-sm text-white/50 hover:text-white transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="mailto:hello@princelabs.in"
              className="text-sm px-5 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition text-white/80"
            >
              Contact
            </a>
            <a
              href="#products"
              className="text-sm px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:opacity-90 transition font-semibold shadow-lg shadow-indigo-500/20"
            >
              Explore Apps
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white/60 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              {menuOpen ? (
                <>
                  <line x1="3" y1="3" x2="19" y2="19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="19" y1="3" x2="3" y2="19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="19" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden mt-2 mx-6 rounded-2xl border border-white/10 bg-[#0d0d14]/95 backdrop-blur-xl p-5 space-y-3">
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block text-white/60 hover:text-white py-2 text-sm transition"
              >
                {label}
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <a href="#products" onClick={() => setMenuOpen(false)} className="block text-center text-sm px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 font-semibold">
                Explore Apps
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO KEYFRAMES ─── injected via style tag ───────────────────────── */}
      <style>{`
        @keyframes clip-slide-up {
          from { clip-path: inset(100% 0 0 0); opacity: 0; transform: translateY(24px); }
          to   { clip-path: inset(0% 0 0 0);   opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50%       { opacity: 0.8; transform: scale(1.08); }
        }
        @keyframes cursor-blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes terminal-line-in {
          from { opacity: 0; transform: translateX(-6px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes badge-in {
          from { opacity: 0; transform: translateY(-8px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .hero-clip-word {
          display: inline-block;
          clip-path: inset(100% 0 0 0);
          opacity: 0;
        }
        .hero-clip-word.animate {
          animation: clip-slide-up 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .hero-fade {
          opacity: 0;
        }
        .hero-fade.animate {
          animation: fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .gradient-shimmer {
          background: linear-gradient(
            90deg,
            #818cf8 0%, #a78bfa 25%, #f0abfc 50%, #a78bfa 75%, #818cf8 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 4s linear infinite;
        }
        .glow-orb-anim {
          animation: glow-pulse 6s ease-in-out infinite;
        }
        .terminal-line {
          animation: terminal-line-in 0.3s ease forwards;
        }
        .cursor-blink {
          animation: cursor-blink 1s step-end infinite;
        }
      `}</style>

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-10 pt-28 pb-20 overflow-hidden">

        {/* Hero-specific floating glow orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="glow-orb-anim absolute top-1/4 left-[15%] w-[380px] h-[380px] rounded-full bg-indigo-500/[0.1] blur-[100px]" />
          <div className="glow-orb-anim absolute top-1/3 right-[10%] w-[320px] h-[320px] rounded-full bg-violet-500/[0.1] blur-[90px]" style={{ animationDelay: "2s" }} />
          <div className="glow-orb-anim absolute bottom-1/4 left-1/2 w-[240px] h-[240px] rounded-full bg-fuchsia-500/[0.07] blur-[80px]" style={{ animationDelay: "4s" }} />
          {/* Floating particles */}
          {[
            { x: "12%",  y: "20%", size: 2, delay: "0s",    dur: "3.2s" },
            { x: "88%",  y: "15%", size: 3, delay: "0.5s",  dur: "4s" },
            { x: "25%",  y: "75%", size: 2, delay: "1s",    dur: "3.5s" },
            { x: "78%",  y: "65%", size: 2, delay: "1.5s",  dur: "2.8s" },
            { x: "55%",  y: "10%", size: 3, delay: "0.8s",  dur: "4.2s" },
            { x: "40%",  y: "85%", size: 2, delay: "2s",    dur: "3.8s" },
            { x: "92%",  y: "45%", size: 2, delay: "0.3s",  dur: "3s" },
            { x: "6%",   y: "55%", size: 3, delay: "1.8s",  dur: "4.5s" },
          ].map((p, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/20"
              style={{
                left: p.x, top: p.y,
                width: p.size, height: p.size,
                animation: `glow-pulse ${p.dur} ease-in-out infinite`,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1fr_0.85fr] gap-12 xl:gap-20 items-center">

          {/* ── LEFT: Copy ─────────────────────────────────────────────────── */}
          <div>
            {/* Badge */}
            <div
              className={`hero-fade ${heroReady ? "animate" : ""} inline-flex items-center gap-2.5 rounded-full border border-indigo-500/25 bg-indigo-500/[0.08] px-4 py-2 text-xs text-indigo-300 mb-10`}
              style={{ animationDelay: "0ms" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-400" />
              </span>
              Building in public &nbsp;·&nbsp; India-first &nbsp;·&nbsp; v1.0.4 live
            </div>

            {/* Headline — each word clip-slides in */}
            <h1
              className="font-black leading-[1.04] tracking-[-0.02em] mb-0"
              style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)" }}
            >
              {/* Line 1 */}
              <span className="block overflow-hidden">
                {["We", "craft", "software"].map((word, i) => (
                  <span key={word} style={{ display: "inline-block", marginRight: "0.25em" }}>
                    <span
                      className={`hero-clip-word ${heroReady ? "animate" : ""}`}
                      style={{ animationDelay: `${80 + i * 90}ms` }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </span>
              {/* Line 2 — gradient shimmer */}
              <span className="block overflow-hidden mt-1">
                <span
                  className={`hero-clip-word ${heroReady ? "animate" : ""} gradient-shimmer`}
                  style={{ animationDelay: "360ms" }}
                >
                  that thinks ahead.
                </span>
              </span>
            </h1>

            {/* Sub-headline */}
            <p
              className={`hero-fade ${heroReady ? "animate" : ""} mt-7 text-white/45 max-w-[520px] leading-[1.75]`}
              style={{
                fontSize: "clamp(0.95rem, 1.5vw, 1.125rem)",
                animationDelay: "520ms",
              }}
            >
              PrinceLabs engineers Android apps, AI-powered tools, and modern
              digital products — built for real users, shipped for India.
              <span className="block mt-2 text-white/25 text-sm">
                From solo indie to a full product ecosystem.
              </span>
            </p>

            {/* CTAs */}
            <div
              className={`hero-fade ${heroReady ? "animate" : ""} mt-10 flex flex-wrap gap-4`}
              style={{ animationDelay: "680ms" }}
            >
              {/* Primary CTA */}
              <a
                href="#products"
                className="group relative flex items-center gap-2.5 rounded-2xl px-7 py-3.5 font-bold text-sm overflow-hidden"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6, #a855f7)" }}
              >
                {/* shimmer sweep on hover */}
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)", backgroundSize: "200% 100%", animation: "shimmer 1.2s linear infinite" }}
                />
                <span className="relative">Explore Apps</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="relative group-hover:translate-x-0.5 transition-transform">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              {/* Secondary CTA */}
              <a
                href="mailto:hello@princelabs.in"
                className="group relative flex items-center gap-2.5 rounded-2xl border border-white/[0.12] bg-white/[0.04] px-7 py-3.5 font-semibold text-sm text-white/75 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300"
              >
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path d="M1.5 3.5h12v8h-12zM1.5 3.5l6 5 6-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Get in touch
              </a>

              {/* Ghost pill: Play Store */}
              <a
                href="#products"
                className="flex items-center gap-2 rounded-full border border-white/[0.07] bg-transparent px-5 py-3.5 text-xs text-white/35 hover:text-white/60 hover:border-white/15 transition-all duration-300"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.18 23.76a2 2 0 0 0 2.82.14l.14-.14L17.5 12 6.14.24A2 2 0 0 0 3 2v20c0 .68.35 1.3.18 1.76zM20.82 10.58l-2.96-1.7-3.44 3.12 3.44 3.12 3-1.72a2 2 0 0 0 0-2.82z" />
                </svg>
                View on Play Store
              </a>
            </div>

            {/* Floating micro-stats strip */}
            <div
              className={`hero-fade ${heroReady ? "animate" : ""} mt-12 flex items-center gap-6 flex-wrap`}
              style={{ animationDelay: "820ms" }}
            >
              {[
                { value: "5K+", label: "Downloads" },
                { value: "4.8★", label: "Rating" },
                { value: "3", label: "Apps live" },
              ].map(({ value, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <span className="text-base font-bold text-white/80">{value}</span>
                  <span className="text-xs text-white/25">{label}</span>
                  <span className="w-px h-4 bg-white/10 last:hidden" />
                </div>
              ))}
              <span className="text-[10px] text-white/15 tracking-[0.25em] uppercase ml-2">
                SIMPLICITY THAT THINKS AHEAD.
              </span>
            </div>
          </div>

          {/* ── RIGHT: Animated Terminal ────────────────────────────────────── */}
          <div
            className={`hero-fade ${heroReady ? "animate" : ""} relative`}
            style={{ animationDelay: "300ms" }}
          >
            {/* Glow behind terminal */}
            <div className="absolute -inset-4 bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-transparent blur-3xl rounded-3xl" />

            <div className="relative rounded-2xl border border-white/[0.09] bg-[#0a0a0f]/90 backdrop-blur-2xl shadow-2xl shadow-black/60 overflow-hidden">
              {/* Terminal title bar */}
              <div className="flex items-center gap-3 px-5 py-3.5 border-b border-white/[0.06] bg-white/[0.02]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.06] rounded-md px-4 py-1">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <circle cx="5" cy="5" r="4" stroke="white" strokeOpacity="0.3" strokeWidth="1" />
                      <path d="M3 5l1.5 1.5L7 3.5" stroke="white" strokeOpacity="0.3" strokeWidth="1" strokeLinecap="round" />
                    </svg>
                    <span className="text-[10px] text-white/25 font-mono">princelabs — terminal</span>
                  </div>
                </div>
                <div className="text-[10px] text-white/20 font-mono">zsh</div>
              </div>

              {/* Terminal body */}
              <div className="p-5 font-mono text-xs leading-relaxed min-h-[280px]">
                {terminalLines.filter((line): line is string => line !== undefined).map((line, i) => {
                  const isSuccess = line.startsWith("✓");
                  const isCmd    = line.startsWith("$");
                  const isLaunch = line.startsWith("▶");
                  const isEmpty  = line === "";
                  return (
                    <div
                      key={i}
                      className="terminal-line"
                      style={{ animationDelay: `${i * 30}ms` }}
                    >
                      {isEmpty ? (
                        <div className="h-3" />
                      ) : (
                        <span
                          className={
                            isCmd    ? "text-violet-300" :
                            isSuccess ? "text-emerald-400" :
                            isLaunch  ? "text-amber-300 font-semibold" :
                            "text-white/40"
                          }
                        >
                          {line}
                        </span>
                      )}
                    </div>
                  );
                })}
                {/* Blinking cursor */}
                {terminalLines.length > 0 && (
                  <span className="cursor-blink inline-block w-2 h-3.5 bg-violet-400/70 ml-0.5 align-middle" />
                )}
              </div>

              {/* Bottom status bar */}
              <div className="flex items-center justify-between px-5 py-2.5 border-t border-white/[0.05] bg-white/[0.01]">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-[10px] text-white/25 font-mono">main</span>
                  </div>
                  <span className="text-[10px] text-white/15 font-mono">TypeScript · Ionic · Capacitor</span>
                </div>
                <span className="text-[10px] text-white/15 font-mono">UTF-8</span>
              </div>
            </div>

            {/* Floating badge — live */}
            <div
              className="absolute -top-3 -right-3 flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 backdrop-blur-sm"
              style={{ animation: "badge-in 0.5s 1.2s cubic-bezier(0.16,1,0.3,1) both" }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-semibold text-emerald-300">Play Store · Live</span>
            </div>

            {/* Floating badge — version */}
            <div
              className="absolute -bottom-3 -left-3 flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1.5 backdrop-blur-sm"
              style={{ animation: "badge-in 0.5s 1.5s cubic-bezier(0.16,1,0.3,1) both" }}
            >
              <span className="text-[10px] font-semibold text-indigo-300">LifeDiary v1.0.4</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/15">Scroll</span>
          <div className="relative w-px h-14">
            <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
            <div
              className="absolute top-0 left-0 right-0 h-6 bg-white/50"
              style={{ animation: "fade-up 1.8s ease-in-out infinite alternate" }}
            />
          </div>
        </div>
      </section>

      {/* ── ABOUT ──────────────────────────────────────────────────────────── */}
      <section id="about" className="relative z-10 py-28 px-6 md:px-10 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-violet-400 font-medium">About</span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black leading-tight">
              From indie experiments to a real digital ecosystem.
            </h2>
            <p className="mt-6 text-white/50 leading-relaxed">
              PrinceLabs started as a solo developer&apos;s mission to build software that doesn&apos;t waste people&apos;s time. Every product is born from a real frustration — and built with the discipline of a funded startup, without the bureaucracy.
            </p>
            <p className="mt-4 text-white/50 leading-relaxed">
              We build Android apps, AI tools, and internet products for the next billion users — starting with India. Our north star: if it&apos;s not simpler than the alternative, it doesn&apos;t ship.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                ["Mission", "Build software that respects user intelligence."],
                ["Vision", "A digital ecosystem for 1B+ Indian internet users."],
                ["Focus", "Android-first, AI-augmented, privacy-respecting."],
                ["Model", "Indie + sustainable — no VC pressure, user-first."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                  <p className="text-xs text-violet-400 uppercase tracking-widest mb-2">{title}</p>
                  <p className="text-sm text-white/60 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Rotating vision quotes */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-indigo-600/10 blur-3xl rounded-full" />
            <div className="relative rounded-3xl border border-white/[0.08] bg-white/[0.02] p-10 min-h-[240px] flex flex-col justify-center">
              <div className="text-5xl mb-6 opacity-20 font-serif">&ldquo;</div>
              {VISION_QUOTES.map((q, i) => (
                <p
                  key={i}
                  className="text-xl md:text-2xl font-medium leading-relaxed text-white/80 absolute transition-all duration-700"
                  style={{
                    opacity: activeQuote === i ? 1 : 0,
                    transform: activeQuote === i ? "translateY(0)" : "translateY(16px)",
                  }}
                >
                  {q}
                </p>
              ))}
              <div className="mt-24 flex gap-2">
                {VISION_QUOTES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveQuote(i)}
                    className={`h-1 rounded-full transition-all duration-300 ${activeQuote === i ? "w-8 bg-violet-400" : "w-4 bg-white/20"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ───────────────────────────────────────────────────────── */}
      <section id="services" className="relative z-10 py-28 px-6 md:px-10 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-medium">Services</span>
              <h2 className="mt-4 text-4xl md:text-5xl font-black leading-tight">
                Everything you need<br />to build and ship.
              </h2>
            </div>
            <p className="text-white/40 max-w-xs leading-relaxed text-sm">
              Full-stack digital product development — from concept to App Store.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className="group relative rounded-3xl border border-white/[0.06] bg-white/[0.02] p-7 hover:border-white/15 hover:bg-white/[0.04] transition duration-300 overflow-hidden"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-indigo-600/5 to-violet-600/5" />

                <div className="text-3xl mb-5">{s.icon}</div>
                <h3 className="text-lg font-bold mb-3">{s.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{s.desc}</p>

                <div className="mt-6 flex items-center gap-1.5 text-white/30 group-hover:text-indigo-400 transition-colors text-sm font-medium">
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-0.5 transition-transform">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ───────────────────────────────────────────────────────── */}
      <section id="products" className="relative z-10 py-28 px-6 md:px-10 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-fuchsia-400 font-medium">Products</span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black">Apps designed for real users.</h2>
            <p className="mt-4 text-white/40 max-w-md mx-auto text-sm leading-relaxed">
              Every product solves a problem we experienced ourselves. No vaporware. No bloat.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {PRODUCTS.map((p) => (
              <div
                key={p.name}
                className="group relative rounded-3xl border border-white/[0.06] bg-white/[0.02] overflow-hidden hover:border-white/15 transition duration-300"
              >
                {/* Gradient header */}
                <div className={`h-44 bg-gradient-to-br ${p.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: "radial-gradient(circle at 30% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)",
                  }} />
                  {/* Fake phone frame */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-40 rounded-t-3xl border-2 border-white/20 bg-black/30 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-3xl font-black text-white/80">{p.name[0]}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold">{p.name}</h3>
                      <p className="text-xs text-white/30 mt-0.5">{p.tag}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg bg-gradient-to-r ${p.color} text-white whitespace-nowrap`}>
                      {p.badge}
                    </span>
                  </div>

                  <p className="text-sm text-white/50 leading-relaxed">{p.desc}</p>

                  <ul className="mt-5 space-y-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-white/50">
                        <span className="w-1 h-1 rounded-full bg-white/30 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex gap-3">
                    <button className="flex-1 text-center text-xs font-semibold py-2.5 rounded-xl border border-white/10 hover:bg-white/10 transition">
                      Learn More
                    </button>
                    {!p.tag.includes("Coming") && (
                      <button className={`flex-1 text-center text-xs font-semibold py-2.5 rounded-xl bg-gradient-to-r ${p.color} hover:opacity-90 transition`}>
                        Download
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS / WHY US ─────────────────────────────────────────────────── */}
      <section className="relative z-10 py-28 px-6 md:px-10 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-emerald-400 font-medium">Why PrinceLabs</span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black">Built to last. Designed to delight.</h2>
          </div>

          {/* Animated stats */}
          <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {STATS.map((s, i) => (
              <div key={s.label} className="text-center rounded-3xl border border-white/[0.06] bg-white/[0.02] p-8">
                <p className="text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                  {i === 3
                    ? `${(counters[i] / 10).toFixed(1)}★`
                    : `${counters[i]}${s.suffix}`}
                </p>
                <p className="mt-2 text-sm text-white/40">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Feature grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: "⚡", title: "Performance-first", desc: "Cold start times measured in milliseconds. We obsess over every frame, every byte." },
              { icon: "🎯", title: "Radical simplicity", desc: "Features that don't serve users get cut. We'd rather do one thing perfectly." },
              { icon: "🤖", title: "AI-native mindset", desc: "AI is infrastructure, not a marketing badge. It runs under the hood where it belongs." },
              { icon: "🔒", title: "Privacy by default", desc: "Offline-first where possible. No unnecessary data collection. Ever." },
              { icon: "📐", title: "Obsessive UI/UX", desc: "Every screen, every tap, every transition is deliberately considered." },
              { icon: "♾️", title: "Scalable systems", desc: "Architecture built to handle growth — from 100 users to 100K without a rewrite." },
            ].map((f) => (
              <div key={f.title} className="flex gap-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 hover:border-white/15 transition duration-300">
                <div className="text-2xl flex-shrink-0 mt-0.5">{f.icon}</div>
                <div>
                  <h3 className="font-bold text-sm mb-2">{f.title}</h3>
                  <p className="text-xs text-white/45 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH STACK ─────────────────────────────────────────────────────── */}
      <section className="relative z-10 py-28 px-6 md:px-10 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-amber-400 font-medium">Tech Stack</span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black">Serious tools for serious products.</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {TECH.map((t) => (
              <div
                key={t.name}
                className={`px-5 py-2.5 rounded-full border text-sm font-medium ${t.color} hover:scale-105 transition-transform duration-200 cursor-default`}
              >
                {t.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ────────────────────────────────────────────────────────── */}
      <section id="process" className="relative z-10 py-28 px-6 md:px-10 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-blue-400 font-medium">Process</span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black">How ideas become products.</h2>
          </div>

          <div className="grid md:grid-cols-5 gap-4 relative">
            {/* Connector line (desktop) */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {PROCESS.map((p) => (
              <div key={p.step} className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-3xl border border-white/[0.08] bg-white/[0.02] flex flex-col items-center justify-center gap-1">
                    <span className="text-2xl">{p.icon}</span>
                    <span className="text-[10px] text-white/20 font-mono">{p.step}</span>
                  </div>
                </div>
                <h3 className="text-base font-bold mb-2">{p.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ────────────────────────────────────────────────────────── */}
      <section id="contact" className="relative z-10 py-28 px-6 md:px-10 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          {/* Big CTA card */}
          <div className="relative rounded-3xl overflow-hidden border border-white/[0.08]">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-violet-600/15 to-fuchsia-600/10" />
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-violet-600/10 blur-3xl" />

            <div className="relative p-12 md:p-16 text-center">
              <span className="text-xs uppercase tracking-[0.3em] text-violet-400 font-medium">Get In Touch</span>
              <h2 className="mt-4 text-4xl md:text-5xl font-black leading-tight">
                Have an idea?<br />Let&apos;s build it.
              </h2>
              <p className="mt-6 text-white/50 max-w-md mx-auto leading-relaxed">
                Whether you want to collaborate, have a product idea, or just want to say hi — we&apos;d love to hear from you.
              </p>

              <a
                href="mailto:hello@princelabs.in"
                className="inline-flex items-center gap-3 mt-8 rounded-2xl bg-white text-black px-8 py-4 font-bold text-base hover:scale-[1.02] transition-transform shadow-2xl shadow-white/10"
              >
                hello@princelabs.in
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3 9h12M11 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              <div className="mt-10 flex items-center justify-center gap-8">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white transition text-sm flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  GitHub
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white transition text-sm flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-white/[0.06] px-6 md:px-10 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-black">
                P
              </div>
              <div>
                <p className="font-bold">PrinceLabs</p>
                <p className="text-[10px] text-white/20 tracking-widest uppercase">Simplicity that thinks ahead.</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-8 text-sm text-white/40">
              {NAV_LINKS.map(({ href, label }) => (
                <a key={href} href={href} className="hover:text-white transition">{label}</a>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/20">© {new Date().getFullYear()} PrinceLabs. All rights reserved.</p>
            <p className="text-xs text-white/20">Made with ♥ in India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}