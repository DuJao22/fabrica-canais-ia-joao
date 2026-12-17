import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Clapperboard,
  Film,
  Layers,
  Play,
  ShoppingBag,
  Sparkles,
  Tv,
  Workflow,
} from 'lucide-react';
import { SKILLS_META, TOTAL_LESSONS, TOTAL_MODULES } from '../data/courseData';

gsap.registerPlugin(ScrollTrigger);

interface HeroParallaxProps {
  completedCount: number;
  overallPercentage: number;
  onStartNow: () => void;
  onViewModules: () => void;
}

export function HeroParallax({
  completedCount,
  overallPercentage,
  onStartNow,
  onViewModules,
}: HeroParallaxProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgGlowRef = useRef<HTMLDivElement>(null);
  const gridLayerRef = useRef<HTMLDivElement>(null);
  const cardsBackRef = useRef<HTMLDivElement>(null);
  const cardsFrontRef = useRef<HTMLDivElement>(null);
  const modulesCounterRef = useRef<HTMLSpanElement>(null);
  const lessonsCounterRef = useRef<HTMLSpanElement>(null);
  const skillsCounterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      const counterObj = { mod: 0, les: 0, skl: 0 };
      gsap.to(counterObj, {
        mod: TOTAL_MODULES,
        les: TOTAL_LESSONS,
        skl: SKILLS_META.length,
        duration: 1.2,
        ease: 'power2.out',
        onUpdate: () => {
          if (modulesCounterRef.current) {
            modulesCounterRef.current.textContent = String(Math.round(counterObj.mod));
          }
          if (lessonsCounterRef.current) {
            lessonsCounterRef.current.textContent = String(Math.round(counterObj.les));
          }
          if (skillsCounterRef.current) {
            skillsCounterRef.current.textContent = String(Math.round(counterObj.skl));
          }
        },
      });

      if (bgGlowRef.current) {
        gsap.to(bgGlowRef.current, {
          yPercent: 22,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (gridLayerRef.current) {
        gsap.to(gridLayerRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (cardsBackRef.current) {
        gsap.to(cardsBackRef.current, {
          y: -55,
          ease: 'none',
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (cardsFrontRef.current) {
        gsap.to(cardsFrontRef.current, {
          y: -95,
          ease: 'none',
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const rect = heroEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      if (cardsBackRef.current) {
        gsap.to(cardsBackRef.current, {
          x: nx * -16,
          rotateY: nx * 3,
          rotateX: ny * -3,
          duration: 0.7,
          ease: 'power2.out',
        });
      }
      if (cardsFrontRef.current) {
        gsap.to(cardsFrontRef.current, {
          x: nx * 24,
          rotateY: nx * 5,
          rotateX: ny * -4,
          duration: 0.7,
          ease: 'power2.out',
        });
      }
    };

    heroEl.addEventListener('mousemove', handleMouseMove);
    return () => {
      heroEl.removeEventListener('mousemove', handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative overflow-hidden border-b border-emerald-500/15 bg-[#030705] pt-14 pb-20 sm:pt-20 sm:pb-28 lg:min-h-[88vh] lg:flex lg:items-center"
    >
      <div
        ref={bgGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-36 left-1/2 h-[560px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.22)_0%,rgba(16,185,129,0.06)_48%,transparent_75%)] blur-3xl" />
        <div className="absolute bottom-[-160px] right-[-80px] h-[440px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(132,204,22,0.14)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute top-1/3 left-[-140px] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.12)_0%,transparent_70%)] blur-3xl" />
      </div>

      <div
        ref={gridLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="emerald-grid"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 64 0 L 0 0 0 64"
                fill="none"
                stroke="rgba(52, 211, 153, 0.12)"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="grid-fade" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="grid-mask">
              <rect width="100%" height="100%" fill="url(#grid-fade)" />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#emerald-grid)" mask="url(#grid-mask)" />
        </svg>
      </div>

      <div aria-hidden="true" className="cinema-vignette pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 space-y-7">
            <p className="hero-stagger text-sm font-medium text-emerald-300">
              Curso completo do zero ao avançado · Muse para Instagram, TikTok, YouTube e Afiliados
            </p>

            <h1
              className="hero-stagger font-display font-bold tracking-tight text-emerald-50 leading-[1.04]"
              style={{
                fontSize: 'clamp(2.35rem, 4.7vw, 4.25rem)',
                textWrap: 'balance',
              }}
            >
              Configure o Muse para{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-lime-300 to-emerald-400 bg-clip-text text-transparent">
                planejar, roteirizar e escalar seus canais
              </span>
            </h1>

            <p className="hero-stagger max-w-2xl text-base sm:text-lg leading-relaxed text-emerald-100/75">
              Todas as aulas escritas passo a passo com prompts prontos para copiar,
              exemplos aplicados e checklists práticos: da ativação do Muse até produção em
              lote e monetização responsável com afiliados (Shopee, Mercado Livre e TikTok
              Shop).
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onStartNow}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-emerald-400 px-6 py-3 text-sm sm:text-base font-semibold text-[#031008] shadow-[0_0_32px_rgba(52,211,153,0.28)] transition-all duration-150 hover:bg-lime-300 hover:shadow-[0_0_40px_rgba(163,230,53,0.35)] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>{completedCount > 0 ? 'Continuar estudos' : 'Começar agora'}</span>
              </button>

              <button
                type="button"
                onClick={onViewModules}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-950/35 px-6 py-3 text-sm sm:text-base font-medium text-emerald-100 backdrop-blur-md transition-all duration-150 hover:border-emerald-300/55 hover:bg-emerald-900/40 whitespace-nowrap shrink-0"
              >
                <span>Ver módulos</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="hero-stagger grid grid-cols-3 gap-4 border-t border-emerald-500/15 pt-7 max-w-xl">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-emerald-50 tabular-nums">
                  <span ref={modulesCounterRef}>{TOTAL_MODULES}</span>
                </div>
                <div className="mt-0.5 text-xs sm:text-sm text-emerald-200/65">
                  módulos completos
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-emerald-300 tabular-nums">
                  <span ref={lessonsCounterRef}>{TOTAL_LESSONS}</span>
                </div>
                <div className="mt-0.5 text-xs sm:text-sm text-emerald-200/65">
                  aulas com prompts
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-lime-300 tabular-nums">
                  {completedCount > 0 ? (
                    <span>{overallPercentage}%</span>
                  ) : (
                    <span ref={skillsCounterRef}>{SKILLS_META.length}</span>
                  )}
                </div>
                <div className="mt-0.5 text-xs sm:text-sm text-emerald-200/65">
                  {completedCount > 0 ? 'seu progresso atual' : 'competências práticas'}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex items-center justify-center py-6 lg:py-0">
            <div className="relative w-full max-w-md lg:max-w-none h-[390px] sm:h-[440px]">
              <div
                ref={cardsBackRef}
                className="absolute inset-0 will-change-transform"
              >
                <div className="glass-surface absolute right-0 top-2 w-[78%] rounded-2xl border border-emerald-500/20 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                  <div className="flex items-center justify-between text-xs text-emerald-300/80">
                    <span>Módulo 3 · Estruturação</span>
                    <span className="font-mono tabular-nums">4 aulas</span>
                  </div>
                  <p className="mt-2 font-display text-base font-semibold text-emerald-50">
                    Contexto fixo, Prompt Mestre e tom do canal no Muse
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-emerald-950">
                      <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-emerald-500 to-lime-400" />
                    </div>
                    <p className="text-xs text-emerald-200/60">
                      Passo a passo mastigado · Prompt copiável em cada aula
                    </p>
                  </div>
                </div>

                <div className="glass-surface absolute bottom-4 left-0 w-[76%] rounded-2xl border border-emerald-500/20 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                  <div className="flex items-center gap-2 text-xs text-emerald-300/80">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Canais e monetização ética</span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl border border-emerald-500/15 bg-[#040a07]/80 px-2 py-2.5">
                      <Clapperboard className="mx-auto h-4 w-4 text-emerald-300" aria-hidden="true" />
                      <div className="mt-1.5 text-xs font-medium text-emerald-100">Instagram</div>
                    </div>
                    <div className="rounded-xl border border-emerald-500/15 bg-[#040a07]/80 px-2 py-2.5">
                      <Film className="mx-auto h-4 w-4 text-lime-300" aria-hidden="true" />
                      <div className="mt-1.5 text-xs font-medium text-emerald-100">TikTok</div>
                    </div>
                    <div className="rounded-xl border border-emerald-500/15 bg-[#040a07]/80 px-2 py-2.5">
                      <Tv className="mx-auto h-4 w-4 text-emerald-300" aria-hidden="true" />
                      <div className="mt-1.5 text-xs font-medium text-emerald-100">YouTube</div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                ref={cardsFrontRef}
                className="relative z-10 flex h-full items-center justify-center will-change-transform pointer-events-none"
              >
                <div className="glass-surface w-[86%] rounded-2xl border border-emerald-400/35 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-lime-300">
                      Guia Prático do Muse
                    </span>
                    <span className="font-mono text-xs text-emerald-300/75 tabular-nums">
                      01 → 14
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-lg sm:text-xl font-semibold text-emerald-50">
                    Conteúdo completo para ler, copiar e executar
                  </h2>

                  <div className="mt-4 space-y-2.5 text-xs sm:text-sm text-emerald-100/80">
                    <div className="flex items-center justify-between rounded-xl border border-emerald-500/15 bg-[#030705]/70 px-3.5 py-2.5">
                      <span className="flex items-center gap-2.5">
                        <Workflow className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                        <span>Ativação DXNLXV e Muse do zero</span>
                      </span>
                      <span className="font-mono text-xs text-emerald-300/75">Mód. 1–3</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-emerald-500/15 bg-[#030705]/70 px-3.5 py-2.5">
                      <span className="flex items-center gap-2.5">
                        <Sparkles className="h-4 w-4 text-lime-300" aria-hidden="true" />
                        <span>Hooks, roteiro, edição e escala</span>
                      </span>
                      <span className="font-mono text-xs text-emerald-300/75">Mód. 5–12</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-emerald-500/15 bg-[#030705]/70 px-3.5 py-2.5">
                      <span className="flex items-center gap-2.5">
                        <ShoppingBag className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                        <span>Shopee, Mercado Livre e TikTok Shop</span>
                      </span>
                      <span className="font-mono text-xs text-emerald-300/75">Mód. 13–14</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
