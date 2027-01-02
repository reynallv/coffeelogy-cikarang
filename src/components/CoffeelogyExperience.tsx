"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Coffee,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { gsap, registerGsap } from "@/lib/gsap";
import { BREW_MODES, BrewModeId, COFFEELOGY_INFO } from "@/data/coffee";
import {
  DummyChatbot,
  ModeBottomSheet,
  ModernFooter,
  ModernNavbar,
  useThemeAndLang,
} from "./StudioWidgets";
import { RichSections } from "./RichSections";

const CHAPTERS = [
  { id: "ch1", label: "Brew Mode", targetProgress: 0.02 },
  { id: "ch2", label: "Recipe", targetProgress: 0.28 },
  { id: "ch3", label: "Tasting Notes", targetProgress: 0.50 },
  { id: "ch4", label: "Look Closer", targetProgress: 0.72 },
  { id: "ch5", label: "Order", targetProgress: 0.94 },
] as const;

export function CoffeelogyExperience() {
  const [modeId, setModeId] = useState<BrewModeId>("v60");
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(BREW_MODES[0].hotspots[0].id);
  const [selectedOptionId, setSelectedOptionId] = useState<string>(BREW_MODES[0].options[0].id);
  const [orderAdded, setOrderAdded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const { dark, toggleDark, lang, toggleLang } = useThemeAndLang();

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseRx: 0, baseRy: 0 });

  const runwayRef = useRef<HTMLDivElement>(null);
  const warmWashRef = useRef<HTMLDivElement>(null);
  const centerpieceRef = useRef<HTMLDivElement>(null);
  const ch1Ref = useRef<HTMLDivElement>(null);
  const ch2LeftRef = useRef<HTMLDivElement>(null);
  const ch2RightRef = useRef<HTMLDListElement>(null);
  const ch3Ref = useRef<HTMLDivElement>(null);
  const ch4Ref = useRef<HTMLDivElement>(null);
  const ch5Ref = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);

  const mode = useMemo(() => BREW_MODES.find((m) => m.id === modeId) ?? BREW_MODES[0], [modeId]);

  const handleSelectMode = (nextId: BrewModeId) => {
    setModeId(nextId);
    setOrderAdded(false);
    window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--cf-accent", mode.accent);
    root.style.setProperty("--cf-accent-soft", mode.accentSoft);
    setSelectedOptionId(mode.options[0].id);
    setSelectedHotspotId(mode.hotspots[0].id);
    setTilt({ rx: 0, ry: 0 });

    if (centerpieceRef.current) {
      gsap.fromTo(
        centerpieceRef.current,
        { scale: 0.94, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 0.55, ease: "power3.out", overwrite: "auto" }
      );
    }
  }, [mode]);

  // Unified Mobile + Desktop 5-Chapter Pinned Scroll Choreography
  useEffect(() => {
    registerGsap();
    const runway = runwayRef.current;
    const centerpiece = centerpieceRef.current;
    if (!runway || !centerpiece) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(centerpiece, { xPercent: 50, yPercent: 0, scale: 1.0, rotateZ: 0 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], {
        opacity: 0, y: 34, pointerEvents: "none",
      });
      gsap.set(warmWashRef.current, { opacity: 0 });
      gsap.set(railRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway, start: "top top", end: "bottom bottom", scrub: 0.65, invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            setActiveChapter(p < 0.17 ? 0 : p < 0.4 ? 1 : p < 0.62 ? 2 : p < 0.83 ? 3 : 4);
          },
        },
      });

      tl.to(ch1Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.12, ease: "power2.in" }, 0.06)
        .to(railRef.current, { opacity: 1, duration: 0.08 }, 0.10)
        .to(centerpiece, { xPercent: 0, scale: 0.88, rotateZ: -1.2, duration: 0.16, ease: "power2.inOut" }, 0.08)
        .to(ch2LeftRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.18)
        .to(ch2RightRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.20)
        .to([ch2LeftRef.current, ch2RightRef.current], { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.36)
        .to(centerpiece, { xPercent: 46, scale: 1.07, rotateZ: 1.4, duration: 0.14, ease: "power2.inOut" }, 0.37)
        .to(warmWashRef.current, { opacity: 1, duration: 0.12 }, 0.39)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.42)
        .to(ch3Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.58)
        .to(warmWashRef.current, { opacity: 0.3, duration: 0.10 }, 0.58)
        .to(centerpiece, { xPercent: 32, scale: 1.0, rotateZ: 0, duration: 0.14, ease: "power2.inOut" }, 0.59)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.64)
        .to(ch4Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.80)
        .to(centerpiece, { xPercent: -50, scale: 0.92, rotateZ: -1, duration: 0.14, ease: "power2.inOut" }, 0.81)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.85)
        .to(centerpiece, { duration: 0.06 }, 0.94);

      return () => {
        tl.kill();
        gsap.set([centerpiece, ch1Ref.current, ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current, warmWashRef.current, railRef.current], { clearProps: "all" });
      };
    });

    mm.add("(max-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(centerpiece, { xPercent: 0, yPercent: 46, scale: 0.72, rotateZ: 0, opacity: 0.95 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], {
        opacity: 0, y: 26, pointerEvents: "none",
      });
      gsap.set(warmWashRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            setActiveChapter(p < 0.17 ? 0 : p < 0.4 ? 1 : p < 0.62 ? 2 : p < 0.83 ? 3 : 4);
          },
        },
      });

      tl.to(ch1Ref.current, { opacity: 0, y: -22, pointerEvents: "none", duration: 0.11, ease: "power2.in" }, 0.06)
        .to(centerpiece, { yPercent: -2, scale: 0.74, rotateZ: -2, duration: 0.15, ease: "power2.inOut" }, 0.08)
        .to(ch2LeftRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.18)
        .to(ch2RightRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.20)
        .to([ch2LeftRef.current, ch2RightRef.current], { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.36)
        .to(centerpiece, { yPercent: 4, scale: 0.96, rotateZ: 2, opacity: 0.42, duration: 0.14, ease: "power2.inOut" }, 0.37)
        .to(warmWashRef.current, { opacity: 1, duration: 0.12 }, 0.39)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.42)
        .to(ch3Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.58)
        .to(warmWashRef.current, { opacity: 0.25, duration: 0.10 }, 0.58)
        .to(centerpiece, { yPercent: -4, scale: 0.80, rotateZ: 0, opacity: 1, duration: 0.14, ease: "power2.inOut" }, 0.59)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.64)
        .to(ch4Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.80)
        .to(centerpiece, { yPercent: -34, scale: 0.64, opacity: 0.35, duration: 0.14, ease: "power2.inOut" }, 0.81)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.85)
        .to(centerpiece, { duration: 0.06 }, 0.94);

      return () => {
        tl.kill();
        gsap.set([centerpiece, ch1Ref.current, ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current, warmWashRef.current], { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  const activeHotspot = mode.hotspots.find((h) => h.id === selectedHotspotId) ?? mode.hotspots[0];
  const selectedOption = mode.options.find((o) => o.id === selectedOptionId) ?? mode.options[0];

  const jumpToChapter = (targetProgress: number) => {
    setMobileMenuOpen(false);
    const runway = runwayRef.current;
    if (!runway) return;
    window.scrollTo({
      top: runway.offsetTop + (runway.offsetHeight - window.innerHeight) * targetProgress,
      behavior: "smooth",
    });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const nudgeTurn = (deltaY: number) =>
    setTilt((prev) => ({ rx: prev.rx, ry: Math.max(-20, Math.min(20, prev.ry + deltaY)) }));

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, baseRx: tilt.rx, baseRy: tilt.ry };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    setTilt({
      rx: Math.max(-12, Math.min(12, dragRef.current.baseRx - (e.clientY - dragRef.current.startY) * 0.12)),
      ry: Math.max(-20, Math.min(20, dragRef.current.baseRy + (e.clientX - dragRef.current.startX) * 0.16)),
    });
  };
  const handlePointerUp = () => { dragRef.current.active = false; };

  return (
    <div className="relative min-h-screen">
      {/* MODERN FLOATING GLASS NAVBAR */}
      <ModernNavbar
        brandName={COFFEELOGY_INFO.shortName}
        locationBadge="Slow Bar · Jababeka 2"
        accent={mode.accent}
        modes={BREW_MODES.map((m) => ({ id: m.id, label: m.shortName, accent: m.accent }))}
        activeModeId={mode.id}
        onSelectMode={(id) => handleSelectMode(id as BrewModeId)}
        onOpenMobileSheet={() => setSheetOpen(true)}
        dark={dark}
        onToggleDark={toggleDark}
        lang={lang}
        onToggleLang={toggleLang}
        ctaLabel={lang === "id" ? `Pesan · ${mode.shortName}` : `Order · ${mode.shortName}`}
        onCtaClick={() => jumpToChapter(0.94)}
      />

      {/* UNIFIED MOBILE + DESKTOP 5-CHAPTER PINNED SCROLL STAGE */}
      <div id="top" ref={runwayRef} className="relative h-[460vh] lg:h-[520vh]">
        <div className="cf-stage-bg sticky top-0 h-[100svh] w-full overflow-hidden">
          <div
            ref={warmWashRef}
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(60% 75% at 64% 48%, ${mode.accentSoft} 0%, transparent 72%)` }}
          />

          <aside ref={railRef} aria-label="Chapters" className="absolute right-7 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 lg:flex">
            {CHAPTERS.map((ch, idx) => {
              const on = idx === activeChapter;
              return (
                <button key={ch.id} type="button" onClick={() => jumpToChapter(ch.targetProgress)} className="group flex h-7 items-center justify-end gap-3 cursor-pointer">
                  <span className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${on ? "opacity-100 translate-x-0 font-semibold text-roast" : "opacity-0 translate-x-1.5 text-roast-soft group-hover:opacity-100 group-hover:translate-x-0"}`}>
                    {ch.label}
                  </span>
                  <i className={`block h-2 w-2 rounded-full transition-all ${on ? "scale-150 cf-accent-bg" : "bg-roast/25 group-hover:bg-roast/55"}`} />
                </button>
              );
            })}
          </aside>

          {/* CENTERPIECE */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div
              ref={centerpieceRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="pointer-events-auto relative w-[min(68vw,280px)] select-none cursor-grab active:cursor-grabbing lg:w-[min(30vw,410px)]"
              style={{ perspective: "1200px" }}
            >
              <div
                className="relative overflow-hidden rounded-[30px] border border-roast/12 bg-cream-cup shadow-[0_32px_80px_-20px_rgba(24,19,16,0.28)] transition-transform duration-150 ease-out"
                style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img src={mode.image} alt={mode.imageAlt} draggable={false} className="h-full w-full object-cover" />
                </div>
                {mode.hotspots.map((spot) => {
                  const isSelected = spot.id === activeHotspot.id;
                  const showHs = activeChapter === 3;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      data-active={isSelected}
                      onClick={(e) => { e.stopPropagation(); setSelectedHotspotId(spot.id); }}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%`, opacity: showHs ? 1 : 0, visibility: showHs ? "visible" : "hidden" }}
                      className="cf-hs cursor-pointer"
                    >
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: isSelected ? "#FCF9F4" : mode.accent }} />
                      <span>{spot.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CH 1: HERO */}
          <div ref={ch1Ref} className="absolute inset-x-5 top-20 z-30 lg:inset-x-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-[clamp(112px,15vh,168px)] lg:w-[min(45vw,640px)]">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-roast-soft sm:text-[11px] lg:mb-4">
              <Coffee className="h-3.5 w-3.5 cf-accent-text" />
              <span>Ruko Boulevard Jababeka 2 · Cikarang Baru</span>
            </div>

            <h1 className="font-display text-[clamp(34px,9vw,84px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em] text-roast lg:text-[clamp(48px,5.4vw,84px)]">
              {mode.name}.
              <span className="mt-1.5 block cf-accent-text">{mode.tagline}</span>
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-roast-soft sm:text-base lg:mt-5">{mode.summary}</p>

            <div className="mt-4 hidden flex-wrap gap-2 lg:flex lg:mt-6">
              {BREW_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectMode(m.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    m.id === mode.id ? "border-transparent text-cream-cup" : "border-roast/15 bg-cream-cup/85 text-roast hover:border-roast/45"
                  }`}
                  style={m.id === mode.id ? { backgroundColor: m.accent } : undefined}
                >
                  {m.shortName}
                </button>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-4 lg:mt-7">
              <button type="button" onClick={() => jumpToChapter(0.28)} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold text-cream-cup cf-accent-bg hover:opacity-90 sm:px-6 sm:py-3.5 sm:text-sm cursor-pointer">
                <span>{lang === "id" ? `Lihat Resep ${mode.name}` : `Discover ${mode.name}`}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="hidden font-mono text-xs uppercase tracking-[0.14em] text-roast-soft sm:inline">Scroll ↓</span>
            </div>
          </div>

          {/* CH 2 */}
          <div ref={ch2LeftRef} className="absolute inset-x-5 top-20 z-30 lg:inset-x-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:w-[min(29vw,430px)] lg:-translate-y-1/2">
            <p className="cf-eyebrow">02 · Brew Parameters</p>
            <h2 className="mt-2 font-display text-[clamp(28px,7.5vw,60px)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-roast lg:mt-3 lg:text-[clamp(38px,4vw,62px)]">
              Precision in every pour.
            </h2>
            <p className="mt-3 hidden text-base leading-relaxed text-roast-soft lg:block">{mode.finePrint}</p>
          </div>

          <dl ref={ch2RightRef} className="absolute inset-x-5 bottom-5 z-30 m-0 grid grid-cols-2 gap-x-5 rounded-2xl bg-cream-cup/90 p-4 backdrop-blur-md lg:inset-x-auto lg:bottom-auto lg:right-[clamp(76px,7vw,120px)] lg:top-1/2 lg:block lg:w-[min(21vw,310px)] lg:-translate-y-1/2 lg:rounded-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            {mode.specs.map((sp, i) => (
              <div key={sp.k} className={`border-t border-roast/15 py-2.5 lg:py-4 ${i === mode.specs.length - 1 ? "lg:border-b" : ""}`}>
                <dt className="cf-spec-dt">{sp.k}</dt>
                <dd className="cf-spec-dd">{sp.v}</dd>
              </div>
            ))}
          </dl>

          {/* CH 3 */}
          <div ref={ch3Ref} className="absolute inset-x-5 top-20 bottom-6 z-30 flex flex-col justify-between lg:inset-x-auto lg:bottom-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:block lg:w-[min(38vw,560px)] lg:-translate-y-1/2">
            <div>
              <p className="cf-eyebrow">03 · Tasting Notes</p>
              <h2 className="mt-2 font-display text-[clamp(32px,8.5vw,74px)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-roast lg:mt-3 lg:text-[clamp(42px,4.5vw,74px)]">
                <span className="cf-accent-text">{mode.sensoryHeadline[0]}</span>{" "}
                <span>{mode.sensoryHeadline[1]}</span>
              </h2>
            </div>
            <div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-roast sm:text-base lg:text-roast-soft">{mode.sensoryLine}</p>
              <div className="mt-4 flex flex-wrap gap-2 lg:mt-6 lg:gap-2.5">
                {mode.notes.map((n) => (
                  <div key={n.label} className="inline-flex items-center gap-2 rounded-full border border-roast/15 bg-cream-cup/85 px-3.5 py-2 text-xs font-bold text-roast">
                    <span className="h-2.5 w-2.5 rounded-full cf-accent-bg" />
                    <span>{n.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CH 4 */}
          <div ref={ch4Ref} className="absolute inset-x-5 top-20 bottom-5 z-30 flex flex-col justify-between pointer-events-none lg:inset-x-auto lg:bottom-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:block lg:w-[min(31vw,440px)] lg:-translate-y-1/2 lg:pointer-events-auto">
            <div>
              <p className="cf-eyebrow">04 · Every Detail Matters</p>
              <h2 className="mt-2 font-display text-[clamp(30px,8vw,66px)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-roast lg:mt-3 lg:text-[clamp(40px,4.2vw,66px)]">
                Turn it.
                <br />
                Look closer.
              </h2>
            </div>
            <div className="pointer-events-auto">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-cream-cup/90 p-1.5 shadow-sm lg:mt-5">
                <button type="button" aria-label="Turn left" onClick={() => nudgeTurn(-10)} className="grid h-8 w-8 place-items-center rounded-full bg-roast text-cream-cup lg:h-9 lg:w-9 cursor-pointer">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="px-2.5 text-xs font-bold text-roast">Drag or tap</span>
                <button type="button" aria-label="Turn right" onClick={() => nudgeTurn(10)} className="grid h-8 w-8 place-items-center rounded-full bg-roast text-cream-cup lg:h-9 lg:w-9 cursor-pointer">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 rounded-2xl border border-roast/12 bg-cream-cup/95 p-4 lg:mt-5 lg:p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] cf-accent-text">Barista Note</p>
                <h3 className="mt-0.5 text-base font-extrabold text-roast lg:mt-1 lg:text-lg">{activeHotspot.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-roast-soft lg:text-sm">{activeHotspot.detail}</p>
              </div>
            </div>
          </div>

          {/* CH 5: CUSTOMIZE CUP / ORDER PREVIEW */}
          <div ref={ch5Ref} className="absolute inset-x-4 bottom-4 z-30 lg:inset-x-auto lg:bottom-auto lg:right-[clamp(76px,7vw,120px)] lg:top-1/2 lg:w-[min(42vw,520px)] lg:-translate-y-1/2">
            <div className="rounded-3xl border border-roast/12 bg-cream-cup/95 p-5 shadow-xl lg:p-7">
              <p className="cf-eyebrow">05 · Make It Yours</p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-roast">
                {mode.name}
              </h2>
              <p className="mt-1 text-xs text-roast-soft">{mode.finePrint}</p>
              <div className="mt-4 space-y-2 lg:mt-5">
                {mode.options.map((opt) => {
                  const active = opt.id === selectedOption.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => { setSelectedOptionId(opt.id); setOrderAdded(false); }}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all lg:px-4 lg:py-3 cursor-pointer ${
                        active ? "border-roast bg-oat" : "border-roast/12 bg-cream-cup hover:border-roast/35"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-roast">{opt.label}</div>
                        <div className="text-xs text-roast-soft">{opt.subtitle}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-roast-soft">{opt.badge}</span>
                        <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${active ? "border-transparent text-cream-cup cf-accent-bg" : "border-roast/25"}`}>
                          {active && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setOrderAdded(true)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold text-cream-cup cf-accent-bg hover:opacity-90 lg:mt-5 cursor-pointer"
              >
                {orderAdded ? <Check className="h-4 w-4" /> : <Coffee className="h-4 w-4" />}
                <span>
                  {orderAdded
                    ? lang === "id"
                      ? `Tersimpan: ${selectedOption.label} (Demo Bar Order)`
                      : `Saved: ${selectedOption.label} (Demo Bar Order)`
                    : lang === "id"
                      ? `Pilih ${selectedOption.label}`
                      : `Select ${selectedOption.label}`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ALL 4 COFFEE MODES */}
      <section id="menu" className="border-t border-roast/12 bg-cream-cup py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="cf-eyebrow">Coffeelogy Slow Bar</p>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[-0.03em] text-roast sm:text-5xl">
                Four ways to drink Jababeka&apos;s best brew.
              </h2>
            </div>
            <p className="max-w-md text-sm text-roast-soft">
              Pilih kategori seduhan di bawah untuk langsung melompat ke atas dan menjelajahi resep serta tasting notes-nya.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BREW_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectMode(m.id)}
                className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${
                  m.id === mode.id ? "border-roast bg-oat" : "border-roast/12 bg-cream-cup hover:border-roast/45"
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img src={m.image} alt={m.imageAlt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div>
                    <span className="mb-3 block h-1.5 w-10 rounded-full" style={{ backgroundColor: m.accent }} />
                    <h3 className="text-lg font-extrabold uppercase text-roast">{m.name}</h3>
                    <p className="mt-1 text-sm text-roast-soft">{m.tagline}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-roast/10 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-roast">
                    <span>{m.specs[0].v}</span>
                    <span className="inline-flex items-center gap-1 font-bold">Switch <ArrowUpRight className="h-3.5 w-3.5" /></span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <RichSections
        accent={mode.accent}
        businessName={COFFEELOGY_INFO.name}
        ratingLabel="Specialty Coffee & Manual Brew Bar di Ruko Boulevard Jababeka 2, Cikarang Baru"
        trustHighlights={[
          { value: "V60", label: "Manual Brew Single-Origin Nusantara & Dunia" },
          { value: "9 BAR", label: "Kalibrasi Espresso & Oat Milk Ready" },
          { value: "16 Jam", label: "Cold Brew Seduh Dingin Rendah Asam" },
        ]}
        menuCategories={["Manual Brew", "Espresso", "Cold & Tonic", "Beans"]}
        menuItems={[
          { category: "Manual Brew", name: "V60 Pour-Over (Hot / Japanese Iced)", duration: "3 Min", desc: "Biji single-origin pilihan diseduh rasio 1:16 untuk kejernihan aroma floral & citrus.", tag: "Signature" },
          { category: "Manual Brew", name: "Kalita Wave Sweet Cup", duration: "3 Min", desc: "Ekstraksi flat-bottom menghasilkan body bulat dan aftertaste manis panjang." },
          { category: "Espresso", name: "Magic / Flat White / Piccolo", duration: "2 Min", desc: "Double ristretto house blend dengan microfoam susu hangat 60°C.", tag: "Favorit" },
          { category: "Espresso", name: "Coffeelogy Palm Sugar & Oat Latte", duration: "2 Min", desc: "Keseimbangan espresso tebal dengan manis gula aren tipis atau creamy oat milk." },
          { category: "Cold & Tonic", name: "16-Hour Cold Brew & Orange Espresso Tonic", duration: "Ready", desc: "Segar, rendah asam, cocok untuk cuaca siang di Jababeka." },
          { category: "Beans", name: "Fresh Roasted Beans (250g · Custom Grind)", duration: "Take Home", desc: "Tersedia Whole Bean, gilingan V60 Filter, atau Espresso." },
        ]}
        steps={[
          { num: "01", title: "Pilih Profil Rasa di Slow Bar", desc: "Diskusikan preferensi fruity, floral, nutty, atau chocolatey langsung dengan barista." },
          { num: "02", title: "Diseduh Segar Per Gelas", desc: "Biji baru digiling sesaat sebelum seduh dengan air mineral terkalibrasi." },
          { num: "03", title: "Dine-In WFH atau Bawa Pulang", desc: "Nikmati suasana santai di Ruko Boulevard Jababeka 2 atau bawa pulang beans 250g." },
        ]}
        faqs={[
          { q: "Apakah bisa konsultasi pilihan biji kopi jika masih pemula manual brew?", a: "Tentu! Barista kami senang berdiskusi dan merekomendasikan origin sesuai selera rasa Anda." },
          { q: "Apakah tersedia opsi susu nabati (Oat Milk)?", a: "Ya, seluruh menu espresso berbasis susu dapat di-upgrade ke Oat Milk." },
          { q: "Di mana lokasi Coffeelogy Cikarang?", a: "Ruko Boulevard Jababeka 2, Jl. Niaga Raya, Cikarang Baru, Bekasi." },
        ]}
        onQuickBook={() => jumpToChapter(0.94)}
      />

      {/* LOCATION & GOOGLE MAPS (Ruko Boulevard Jababeka 2) */}
      <section id="location" className="cf-accent-bg py-24 text-cream-cup">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cream-cup/75">Ruko Boulevard Jababeka 2 · Cikarang Baru</p>
            <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.96] tracking-[-0.03em] sm:text-5xl">
              Duduk di slow bar. Ngobrol soal kopi.
            </h2>
            <p className="text-base leading-relaxed text-cream-cup/90">
              Coffeelogy Cikarang hadir di Jl. Niaga Raya, Ruko Boulevard Jababeka 2 bagi penikmat
              manual brew, espresso seimbang, dan ruang kerja tenang di Cikarang Baru.
            </p>
            <div className="space-y-2 border-y border-cream-cup/25 py-5 font-mono text-xs text-cream-cup/85">
              <p>{COFFEELOGY_INFO.address}</p>
              <p>{COFFEELOGY_INFO.hours}</p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Coffeelogy+Ruko+Boulevard+Jababeka+2+Jl+Niaga+Raya+Cikarang"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cream-cup px-6 py-3.5 text-sm font-bold text-roast hover:opacity-90"
            >
              <MapPin className="h-4 w-4" />
              <span>Buka Google Maps</span>
            </a>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-cream-cup/25 bg-espresso-dark">
              <iframe
                title="Peta Lokasi Coffeelogy Cikarang — Ruko Boulevard Jababeka 2, Jl. Niaga Raya"
                src="https://maps.google.com/maps?q=Ruko+Boulevard+Jababeka+2+Jl+Niaga+Raya+Cikarang&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full border-0 sm:h-[420px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MODERN EDITORIAL FOOTER */}
      <ModernFooter
        brandWordmark={COFFEELOGY_INFO.shortName}
        fullName={COFFEELOGY_INFO.name}
        tagline="Specialty Manual Brew V60, Espresso Bar & Fresh Roasted Beans di Ruko Boulevard Jababeka 2, Cikarang Baru."
        address={COFFEELOGY_INFO.address}
        hours={COFFEELOGY_INFO.hours}
        ratingBadge="Specialty Slow Bar · Jababeka 2"
        accent={mode.accent}
        modes={BREW_MODES.map((m) => ({ id: m.id, name: m.name, badge: m.specs[0].v }))}
        onSelectMode={(id) => handleSelectMode(id as BrewModeId)}
        primaryCtaLabel={lang === "id" ? "Rute ke Slow Bar" : "Directions to Bar"}
        primaryCtaHref="https://www.google.com/maps/search/?api=1&query=Ruko+Boulevard+Jababeka+2+Jl+Niaga+Raya+Cikarang"
        mapsHref="https://www.google.com/maps/search/?api=1&query=Ruko+Boulevard+Jababeka+2+Jl+Niaga+Raya+Cikarang"
        contactLabel="Ruko Boulevard Jababeka 2 · Jl. Niaga Raya"
        lang={lang}
      />

      <ModeBottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={lang === "id" ? "PILIH BREW MODE COFFEELOGY" : "CHOOSE YOUR BREW MODE"}
        activeId={mode.id}
        onSelect={(id) => handleSelectMode(id as BrewModeId)}
        items={BREW_MODES.map((m) => ({
          id: m.id,
          name: m.name,
          subtitle: m.tagline,
          badge: m.specs[0].v,
          image: m.image,
          accent: m.accent,
        }))}
      />

      <DummyChatbot
        lang={lang}
        config={{
          studioName: COFFEELOGY_INFO.name,
          location: COFFEELOGY_INFO.locationShort,
          hours: COFFEELOGY_INFO.hours,
          whatsappDisplay: "Slow Bar Jababeka 2",
          whatsappHref: "#location",
          accent: mode.accent,
          quickPrompts: [
            { id: "Rekomendasi manual brew", en: "Manual brew recommendation" },
            { id: "Ada opsi oat milk?", en: "Do you have oat milk?" },
            { id: "Lokasi Jababeka 2", en: "Location & hours" },
          ],
          replyBuilder: (q, l) => {
            const s = q.toLowerCase();
            if (s.includes("oat") || s.includes("susu") || s.includes("milk")) {
              return l === "id"
                ? "Tersedia! Semua menu berbasis susu (Flat White, Iced Latte, Cold Brew White) bisa diganti ke Oat Milk."
                : "Yes! All milk-based drinks (Flat White, Iced Latte, Cold Brew White) can be customized with Oat Milk.";
            }
            if (s.includes("lokasi") || s.includes("alamat") || s.includes("location") || s.includes("jam")) {
              return l === "id"
                ? `Coffeelogy berada di ${COFFEELOGY_INFO.address}. Jam operasional: ${COFFEELOGY_INFO.hours}.`
                : `Find Coffeelogy at ${COFFEELOGY_INFO.address}. Open ${COFFEELOGY_INFO.hours}.`;
            }
            return l === "id"
              ? "Untuk pecinta rasa bersih & floral, coba Japanese Iced V60 kami; kalau suka creamy & bold, Magic atau Palm Sugar Latte jadi favorit pelanggan Jababeka."
              : "For clean floral notes, try our Japanese Iced V60; for rich velvety balance, our Magic or Signature Latte is a Jababeka favorite.";
          },
        }}
      />
    </div>
  );
}
